const { GoogleGenerativeAI } = require("@google/generative-ai");
const candidates = require("../data/candidates");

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

function normalize(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9+#.]/g, "");
}

function hardFilterCandidates(parsedJD) {
  const required = parsedJD.required_skills || [];
  const min = Math.max(0, Number(parsedJD.experience_min || 0) - 1);
  const max = Number(parsedJD.experience_max || 99) + 1;
  const filtered = candidates.filter((candidate) => {
    const skillOverlap = candidate.skills.some((skill) => required.some((requiredSkill) => normalize(skill).includes(normalize(requiredSkill)) || normalize(requiredSkill).includes(normalize(skill))));
    return candidate.experience_years >= min && candidate.experience_years <= max && skillOverlap;
  });
  return (filtered.length ? filtered : candidates.filter((candidate) => candidate.experience_years >= min && candidate.experience_years <= max)).slice(0, 20);
}

function fallbackScoreCandidate(candidate, parsedJD) {
  const required = parsedJD.required_skills || [];
  const preferred = parsedJD.preferred_skills || [];
  const allSkills = [...required, ...preferred];
  const skillsMatched = candidate.skills.filter((skill) => allSkills.some((jdSkill) => normalize(skill).includes(normalize(jdSkill)) || normalize(jdSkill).includes(normalize(skill))));
  const skillsMissing = required.filter((skill) => !candidate.skills.some((candidateSkill) => normalize(candidateSkill).includes(normalize(skill)) || normalize(skill).includes(normalize(candidateSkill))));
  const skillScore = Math.min(40, Math.round((skillsMatched.length / Math.max(required.length, 1)) * 40));
  const expMin = Number(parsedJD.experience_min || 0);
  const expMax = Number(parsedJD.experience_max || 99);
  const expScore = candidate.experience_years >= expMin && candidate.experience_years <= expMax ? 20 : 12;
  const domainScore = normalize(candidate.domain) === normalize(parsedJD.domain) ? 20 : 8;
  const seniorityScore = candidate.title.toLowerCase().includes(parsedJD.seniority || "") || (parsedJD.seniority === "senior" && candidate.experience_years >= 5) ? 10 : 6;
  const availabilityScore = candidate.availability === "open" ? 10 : candidate.availability === "passive" ? 6 : 2;
  const matchScore = Math.max(45, Math.min(96, skillScore + expScore + domainScore + seniorityScore + availabilityScore));

  return {
    candidate_id: candidate.id,
    match_score: matchScore,
    skills_matched: skillsMatched,
    skills_missing: skillsMissing,
    experience_fit: `${candidate.experience_years} years is ${candidate.experience_years >= expMin && candidate.experience_years <= expMax ? "within" : "near"} the requested ${expMin}-${expMax} year range.`,
    domain_fit: `${candidate.domain} ${normalize(candidate.domain) === normalize(parsedJD.domain) ? "aligns strongly" : "has transferable relevance"} with ${parsedJD.domain}.`,
    overall_reasoning: `${candidate.name} matches on ${skillsMatched.slice(0, 3).join(", ") || "core engineering fundamentals"} and has relevant ${candidate.title} experience. Availability is ${candidate.availability}, which is reflected in the score.`
  };
}

async function scoreCandidateBatch(batch, parsedJD) {
  await delay(600);
  if (!process.env.GEMINI_API_KEY) return batch.map((candidate) => fallbackScoreCandidate(candidate, parsedJD));

  const prompt = `
You are an expert technical recruiter. Score each candidate against this job requirement.

Job Requirements:
- Role: ${parsedJD.role_title}
- Required Skills: ${(parsedJD.required_skills || []).join(", ")}
- Preferred Skills: ${(parsedJD.preferred_skills || []).join(", ")}
- Experience: ${parsedJD.experience_min}-${parsedJD.experience_max} years
- Domain: ${parsedJD.domain}
- Seniority: ${parsedJD.seniority}

Candidates:
${batch.map((c) => `
ID: ${c.id}
Name: ${c.name}
Title: ${c.title}
Skills: ${c.skills.join(", ")}
Experience: ${c.experience_years} years
Domain: ${c.domain}
Availability: ${c.availability}
`).join("\n---\n")}

For each candidate, compute a Match Score 0-100 using these weights:
- Skills overlap with required skills: 40 points
- Experience fit: 20 points
- Domain alignment: 20 points
- Seniority fit: 10 points
- Availability: 10 points

Return ONLY a raw JSON array. No markdown formatting. No code blocks. No explanation. Just the JSON array:
[
  {
    "candidate_id": "c001",
    "match_score": 87,
    "skills_matched": ["skill1", "skill2"],
    "skills_missing": ["skill3"],
    "experience_fit": "one sentence",
    "domain_fit": "one sentence",
    "overall_reasoning": "2-3 sentence explanation"
  }
]
`;
  try {
    const result = await model.generateContent(prompt);
    const parsed = safeParseJSON(result.response.text());
    if (Array.isArray(parsed)) return parsed;
  } catch (error) {
    return batch.map((candidate) => fallbackScoreCandidate(candidate, parsedJD));
  }
  return batch.map((candidate) => fallbackScoreCandidate(candidate, parsedJD));
}

async function matchCandidates(parsedJD) {
  const filtered = hardFilterCandidates(parsedJD);
  const results = [];
  for (let i = 0; i < filtered.length; i += 4) {
    const batch = filtered.slice(i, i + 4);
    const scored = await scoreCandidateBatch(batch, parsedJD);
    results.push(...scored);
  }
  return results.sort((a, b) => (b.match_score || 0) - (a.match_score || 0)).slice(0, 15);
}

module.exports = { hardFilterCandidates, scoreCandidateBatch, matchCandidates };
