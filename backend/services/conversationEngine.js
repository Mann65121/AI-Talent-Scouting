const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function safeParseJSON(text) {
  try {
    const cleaned = String(text || "").replace(/```json|```/g, "").trim();
    return JSON.parse(cleaned);
  } catch (e) {
    return null;
  }
}

function fallbackConversation(candidate, parsedJD, recruiterIntro) {
  const open = candidate.availability === "open";
  const passive = candidate.availability === "passive";
  const interestScore = Math.round((candidate.response_likelihood || 0.5) * 100);
  const interestLevel = interestScore >= 75 ? "High" : interestScore >= 50 ? "Medium" : interestScore >= 30 ? "Low" : "Not Interested";
  const candidateReply1 = open
    ? "Thanks for reaching out. This sounds relevant, especially the domain and scale. I would like to know more about the team and compensation range."
    : passive
      ? "Thanks for sharing. I am not actively looking, but the role sounds interesting enough to understand more."
      : "Thanks for thinking of me. I am happy in my current role and not exploring opportunities right now.";
  const recruiterFollowup = `The role focuses on ${parsedJD.required_skills?.slice(0, 3).join(", ")} and offers strong ownership in a ${parsedJD.domain} environment. Would the scope, location, and compensation range work for you?`;
  const candidateReply2 = open
    ? "Yes, the scope is aligned with my background. If the team is strong and the package is close to expectations, I would be interested in a first conversation."
    : passive
      ? "It could be worth a discussion if the role has strong technical ownership and the compensation is meaningful. My notice period may need planning."
      : "I will pass for now, but you can keep my profile for future roles that are a very strong fit.";

  return {
    interest_score: interestScore,
    interest_level: interestLevel,
    interest_signals: open ? ["Asked about next steps", "Compensation range is in consideration", "Role scope appears aligned"] : passive ? ["Open to learning more", "Interested in ownership", "Considering compensation fit"] : ["Polite response"],
    red_flags: [candidate.notice_period_days > 60 ? "Long notice period" : null, candidate.availability === "not_looking" ? "Not actively exploring" : null].filter(Boolean),
    conversation: [
      { role: "recruiter", message: recruiterIntro },
      { role: "candidate", message: candidateReply1 },
      { role: "recruiter", message: recruiterFollowup },
      { role: "candidate", message: candidateReply2 }
    ]
  };
}

async function simulateConversation(candidate, parsedJD) {
  await delay(600);
  const recruiterIntro = `Hi ${candidate.name.split(" ")[0]}, I came across your profile and I'm impressed by your experience in ${candidate.skills.slice(0, 2).join(" and ")}. We have an exciting ${parsedJD.role_title} opportunity at a ${parsedJD.domain} company that might be a great fit for you. Would you be open to learning more?`;

  if (!process.env.GEMINI_API_KEY) {
    const fallback = fallbackConversation(candidate, parsedJD, recruiterIntro);
    return { candidate_id: candidate.id, ...fallback };
  }

  const prompt = `
You are simulating a realistic LinkedIn/WhatsApp recruiter outreach conversation.

Candidate Profile:
- Name: ${candidate.name}
- Current Title: ${candidate.title} at ${candidate.current_company}
- Experience: ${candidate.experience_years} years
- Skills: ${candidate.skills.join(", ")}
- Availability: ${candidate.availability}
- Personality: ${candidate.personality_traits.join(", ")}
- Response Likelihood: ${candidate.response_likelihood} (0=not interested, 1=very interested)
- Current CTC: ${candidate.current_ctc_lpa} LPA, Expected: ${candidate.expected_ctc_lpa} LPA
- Notice Period: ${candidate.notice_period_days} days

Job Being Offered:
- Role: ${parsedJD.role_title}
- Domain: ${parsedJD.domain}
- Required Skills: ${(parsedJD.required_skills || []).join(", ")}
- Compensation: ${parsedJD.compensation_min_lpa || "competitive"}-${parsedJD.compensation_max_lpa || "open"} LPA

Conversation so far:
Recruiter: "${recruiterIntro}"

Now generate the next 3 turns of the conversation: candidate reply, recruiter follow-up, candidate final response.
The candidate's enthusiasm should reflect their response_likelihood score (${candidate.response_likelihood}).
If availability is "not_looking", candidate should express low interest politely.
If availability is "open", candidate should be enthusiastic.
If "passive", candidate is cautiously interested.

Also extract:
- interest_score: 0-100 based on the candidate's responses
- interest_level: "High" | "Medium" | "Low" | "Not Interested"
- interest_signals: array of 2-3 positive signals from conversation
- red_flags: array of 0-2 concerns

Return ONLY a raw JSON object. No markdown formatting. No code blocks. No explanation. Just the JSON:
{
  "candidate_reply_1": "string",
  "recruiter_followup": "string",
  "candidate_reply_2": "string",
  "interest_score": number,
  "interest_level": "High|Medium|Low|Not Interested",
  "interest_signals": ["signal1", "signal2"],
  "red_flags": ["flag1"]
}
`;

  try {
    const result = await model.generateContent(prompt);
    const conv = safeParseJSON(result.response.text());
    if (!conv) throw new Error("Gemini returned invalid JSON");
    return {
      candidate_id: candidate.id,
      interest_score: conv.interest_score,
      interest_level: conv.interest_level,
      interest_signals: conv.interest_signals || [],
      red_flags: conv.red_flags || [],
      conversation: [
        { role: "recruiter", message: recruiterIntro },
        { role: "candidate", message: conv.candidate_reply_1 },
        { role: "recruiter", message: conv.recruiter_followup },
        { role: "candidate", message: conv.candidate_reply_2 }
      ]
    };
  } catch (error) {
    const fallback = fallbackConversation(candidate, parsedJD, recruiterIntro);
    return { candidate_id: candidate.id, ...fallback };
  }
}

module.exports = { simulateConversation };
