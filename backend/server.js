require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const jdRoutes = require("./routes/jd");
const candidateRoutes = require("./routes/candidates");
const outreachRoutes = require("./routes/outreach");
const allCandidates = require("./data/candidates");
const { parseJD } = require("./services/jdParser");
const { matchCandidates } = require("./services/candidateMatcher");
const { simulateConversation } = require("./services/conversationEngine");
const { computeFinalRanking } = require("./services/scorer");

const app = express();
const PORT = process.env.PORT || 3001;
const isProduction = process.env.NODE_ENV === "production";
const allowedOrigin = process.env.CORS_ORIGIN;

app.use(cors({ origin: allowedOrigin || true }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, app: "TalentRadar", model: "gemini-1.5-flash", free_tier_only: true });
});

app.use("/api/jd", jdRoutes);
app.use("/api/candidates", candidateRoutes);
app.use("/api/outreach", outreachRoutes);

app.post("/api/pipeline/run", async (req, res, next) => {
  const startedAt = Date.now();
  try {
    const { jd_text } = req.body;
    if (!jd_text || jd_text.trim().length < 100) {
      return res.status(400).json({ error: "Please provide a job description of at least 100 characters." });
    }

    const parsedJD = await parseJD(jd_text);
    const matchResults = await matchCandidates(parsedJD);
    const matchedCandidates = matchResults
      .map((match) => allCandidates.find((candidate) => candidate.id === match.candidate_id))
      .filter(Boolean);

    const outreachResults = [];
    for (const candidate of matchedCandidates) {
      outreachResults.push(await simulateConversation(candidate, parsedJD));
    }

    const shortlist = computeFinalRanking(matchedCandidates, matchResults, outreachResults);
    res.json({
      parsed_jd: parsedJD,
      shortlist,
      total_candidates_scanned: allCandidates.length,
      total_matched: matchedCandidates.length,
      processing_time_seconds: Math.round((Date.now() - startedAt) / 1000)
    });
  } catch (error) {
    next(error);
  }
});

if (isProduction) {
  const frontendDist = path.join(__dirname, "..", "frontend", "dist");
  app.use(express.static(frontendDist));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(frontendDist, "index.html"));
  });
}

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({
    error: error.message || "Internal server error",
    hint: "Check backend/.env for GEMINI_API_KEY. TalentRadar uses Gemini free tier only."
  });
});

app.listen(PORT, () => {
  console.log(`TalentRadar backend listening on http://localhost:${PORT}`);
});
