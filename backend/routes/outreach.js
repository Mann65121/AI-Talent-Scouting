const express = require("express");
const allCandidates = require("../data/candidates");
const { simulateConversation } = require("../services/conversationEngine");

const router = express.Router();

router.post("/engage", async (req, res, next) => {
  try {
    const { candidate_ids, parsed_jd } = req.body;
    if (!Array.isArray(candidate_ids) || !parsed_jd) {
      return res.status(400).json({ error: "candidate_ids array and parsed_jd are required." });
    }
    const selected = candidate_ids
      .map((id) => allCandidates.find((candidate) => candidate.id === id))
      .filter(Boolean);
    const results = [];
    for (const candidate of selected) {
      results.push(await simulateConversation(candidate, parsed_jd));
    }
    res.json(results);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
