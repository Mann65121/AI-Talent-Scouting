function computeFinalRanking(candidates, matchResults, outreachResults) {
  const matchMap = {};
  matchResults.forEach((m) => { matchMap[m.candidate_id] = m; });

  const outreachMap = {};
  outreachResults.forEach((o) => { outreachMap[o.candidate_id] = o; });

  const ranked = candidates.map((candidate) => {
    const match = matchMap[candidate.id] || {};
    const outreach = outreachMap[candidate.id] || {};
    const matchScore = match.match_score || 0;
    const interestScore = outreach.interest_score || 0;
    const combinedScore = Math.round((matchScore * 0.6) + (interestScore * 0.4));

    return {
      ...candidate,
      match_score: matchScore,
      interest_score: interestScore,
      combined_score: combinedScore,
      skills_matched: match.skills_matched || [],
      skills_missing: match.skills_missing || [],
      experience_fit: match.experience_fit || "",
      domain_fit: match.domain_fit || "",
      overall_reasoning: match.overall_reasoning || "",
      interest_level: outreach.interest_level || "Unknown",
      interest_signals: outreach.interest_signals || [],
      red_flags: outreach.red_flags || [],
      conversation: outreach.conversation || []
    };
  });

  ranked.sort((a, b) => b.combined_score - a.combined_score);
  return ranked.slice(0, 10);
}

module.exports = { computeFinalRanking };
