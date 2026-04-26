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

function fallbackParseJD(jdText) {
  const text = jdText || "";
  const skills = ["Node.js", "Python", "PostgreSQL", "Redis", "AWS", "RESTful API", "Microservices", "Docker", "Kubernetes", "GraphQL", "Kafka"].filter((skill) =>
    text.toLowerCase().includes(skill.toLowerCase().replace("restful api", "restful"))
  );
  const expMatch = text.match(/(\d+)\s*[-\u2013]\s*(\d+)\s*years?/i) || text.match(/(\d+)\+?\s*years?/i);
  const min = expMatch ? Number(expMatch[1]) : 3;
  const max = expMatch && expMatch[2] ? Number(expMatch[2]) : min + 3;
  const titleMatch = text.match(/Role:\s*([^\n]+)/i) || text.match(/hiring\s+(?:a|an)?\s*([^.\n]+)/i);
  const locationMatch = text.match(/Location:\s*([^\n(]+)/i);
  const compensationMatch = text.match(/(\d+)\s*[-\u2013]\s*(\d+)\s*LPA/i);

  return {
    role_title: titleMatch ? titleMatch[1].trim() : "Software Engineer",
    seniority: /principal/i.test(text) ? "principal" : /lead/i.test(text) ? "lead" : /senior/i.test(text) ? "senior" : min <= 2 ? "junior" : "mid",
    required_skills: skills.length ? skills.slice(0, 7) : ["JavaScript", "Python", "SQL"],
    preferred_skills: skills.slice(7),
    experience_min: min,
    experience_max: max,
    domain: /fintech/i.test(text) ? "FinTech" : /edtech/i.test(text) ? "EdTech" : /saas/i.test(text) ? "SaaS" : "Technology",
    location: locationMatch ? locationMatch[1].trim() : "India",
    responsibilities: ["Build and maintain production systems", "Collaborate with cross-functional teams", "Drive technical decisions"],
    nice_to_have: skills.slice(7),
    culture_signals: ["ownership-driven", "collaborative", "data-forward"],
    compensation_min_lpa: compensationMatch ? Number(compensationMatch[1]) : null,
    compensation_max_lpa: compensationMatch ? Number(compensationMatch[2]) : null
  };
}

async function parseJD(jdText) {
  if (!process.env.GEMINI_API_KEY) return fallbackParseJD(jdText);
  await delay(600);
  const prompt = `
You are an expert recruiter AI. Parse the following Job Description and extract structured information.

JD:
${jdText}

Return ONLY a raw JSON object with this exact structure. No markdown. No code blocks. No explanation. Just the JSON:
{
  "role_title": "string",
  "seniority": "junior|mid|senior|lead|principal",
  "required_skills": ["skill1", "skill2"],
  "preferred_skills": ["skill1", "skill2"],
  "experience_min": number,
  "experience_max": number,
  "domain": "string",
  "location": "string",
  "responsibilities": ["resp1", "resp2"],
  "nice_to_have": ["thing1", "thing2"],
  "culture_signals": ["signal1", "signal2"],
  "compensation_min_lpa": number or null,
  "compensation_max_lpa": number or null
}
`;
  try {
    const result = await model.generateContent(prompt);
    return safeParseJSON(result.response.text()) || fallbackParseJD(jdText);
  } catch (error) {
    return fallbackParseJD(jdText);
  }
}

module.exports = { parseJD, safeParseJSON, delay };
