const express = require("express");
const allCandidates = require("../data/candidates");
const { hardFilterCandidates, matchCandidates } = require("../services/candidateMatcher");

const router = express.Router();

router.get("/", (req, res) => {
  res.json(allCandidates);
});

router.post("/match", async (req, res, next) => {
  try {
    const { parsed_jd } = req.body;
    if (!parsed_jd) return res.status(400).json({ error: "parsed_jd is required." });
    const matches = await matchCandidates(parsed_jd);
    res.json({
      hard_filtered_count: hardFilterCandidates(parsed_jd).length,
      matches
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
