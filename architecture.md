# TalentRadar Architecture

## Pipeline

```text
JD Input
  -> JD Parser (Gemini)
  -> Candidate DB (55 profiles)
  -> Hard Filter
  -> AI Match Scorer (Gemini, batched)
  -> Conversation Simulator (Gemini, per candidate)
  -> Scorer (weighted formula)
  -> Ranked Shortlist
```

## Components

JD Parser extracts structured role data from free-form text: title, seniority, skills, experience range, domain, location, responsibilities, compensation, and culture signals.

Candidate DB is an in-memory synthetic dataset of 55 realistic Indian tech candidates across software engineering, data science, product, DevOps, design, analytics, and cybersecurity.

Hard Filter narrows candidates using experience range and at least one required-skill overlap. This keeps Gemini calls small and free-tier friendly.

AI Match Scorer sends candidates to Gemini in batches of 4. It returns a match score plus matched skills, missing skills, experience fit, domain fit, and reasoning.

Conversation Simulator runs a realistic 4-turn recruiter/candidate exchange for each top candidate. Candidate enthusiasm is shaped by availability and `response_likelihood`.

Scorer combines match score and interest score into a final ranking.

## Scoring Formula

Match Score:

```text
Skills overlap: 40
Experience fit: 20
Domain alignment: 20
Seniority fit: 10
Availability: 10
Total: 100
```

Final ranking:

```text
Combined Score = round((Match Score * 0.6) + (Interest Score * 0.4))
```

The system ranks the top 10 candidates by combined score.

## Why Gemini Flash

`gemini-1.5-flash` is fast, capable at structured JSON extraction, and available through a free tier suitable for hackathon demos. TalentRadar uses it for three bounded tasks: JD parsing, match explanation, and outreach simulation.

## Free-Tier Controls

- 600ms delay before Gemini calls.
- Candidate scoring batches never exceed 4 candidates.
- Outreach simulation runs sequentially.
- If Gemini returns invalid JSON or an API call fails, local fallback scoring and conversation generation keep the demo working.

## Tradeoffs

Synthetic candidates avoid privacy, scraping, and paid-data issues, but they do not represent real availability.

Simulated outreach is useful for demonstrating agent reasoning and engagement ranking, but a production recruiter workflow would need consent-based messaging, real candidate responses, unsubscribe handling, and audit logging.

In-memory storage keeps setup simple and free, but production deployments would need persistent storage, authentication, observability, and rate-limit queues.
