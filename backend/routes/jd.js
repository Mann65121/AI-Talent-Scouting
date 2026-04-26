const express = require("express");
const { parseJD } = require("../services/jdParser");

const router = express.Router();

router.post("/parse", async (req, res, next) => {
  try {
    const { jd_text } = req.body;
    if (!jd_text || jd_text.trim().length < 30) {
      return res.status(400).json({ error: "jd_text must contain a meaningful job description." });
    }
    const parsed = await parseJD(jd_text);
    res.json(parsed);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
