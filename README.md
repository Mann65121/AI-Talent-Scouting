# TalentRadar

TalentRadar is an AI-powered talent scouting and engagement agent for the Deccan AI Catalyst Hackathon. It accepts a job description, parses the role requirements, scans a synthetic database of 55 Indian tech candidates, simulates outreach, and returns an explainable ranked shortlist.

All AI uses Google Gemini API with the free-tier `gemini-1.5-flash` model. No paid APIs, databases, or external recruiting services are used.

## Live Demo

Run locally - instructions below.

## Architecture Overview

```text
JD Input
  -> JD Parser (Gemini)
  -> Candidate DB (55 synthetic profiles)
  -> Hard Filter
  -> AI Match Scorer (Gemini, batches of 4)
  -> Conversation Simulator (Gemini, one candidate at a time)
  -> Weighted Scorer
  -> Ranked Shortlist
```

## Tech Stack

- Frontend: React, Vite, TailwindCSS, lucide-react
- Backend: Node.js, Express
- AI: Google Gemini API, `gemini-1.5-flash`
- Storage: In-memory synthetic data
- Cost: Free tier only

## Setup Instructions

1. Get a free Gemini API key at [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Sign in with any Google account.
3. Click **Create API Key** and copy it.
4. Clone or open this repo.
5. Install backend dependencies:

```bash
cd backend
npm install
```

6. Create `backend/.env`:

```bash
GEMINI_API_KEY=your_key_here
PORT=3001
NODE_ENV=development
```

7. Install frontend dependencies:

```bash
cd ../frontend
npm install
```

8. Start both apps in separate terminals:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

9. Open [http://localhost:5173](http://localhost:5173).

## Production Build

TalentRadar can run as one deployable web service. The backend serves the Vite production build from `frontend/dist`.

From the project root:

```bash
npm run deploy:build
NODE_ENV=production GEMINI_API_KEY=your_key_here npm start
```

Then open:

```text
http://localhost:3001
```

## Deploying Free

### Render

This repo includes `render.yaml`.

1. Push the project to GitHub.
2. Create a new Render Blueprint from the repo.
3. Add environment variable `GEMINI_API_KEY`.
4. Keep `NODE_ENV=production`.
5. Deploy on the free web service plan.

### Railway or similar Node hosts

Use:

```bash
npm run deploy:build
```

Start command:

```bash
npm start
```

Environment variables:

```env
NODE_ENV=production
GEMINI_API_KEY=your_key_here
```

### Docker

```bash
docker build -t talent-radar .
docker run -p 3001:3001 -e GEMINI_API_KEY=your_key_here talent-radar
```

## How to Use

1. Paste a job description into the home page textarea, or click **Load Sample JD**.
2. Click **Run AI Agent**.
3. Wait while TalentRadar parses the JD, matches candidates, simulates outreach, and ranks the shortlist.
4. Review the results dashboard.
5. Filter by interest level, export the CSV, or open a candidate detail page.
6. Inspect the score explanation, interest signals, red flags, and simulated conversation transcript.

Screenshots to capture for demos: home JD input, loading pipeline, results table, candidate detail conversation.

## Scoring Logic

Match Score is 0-100:

- Skills overlap with required skills: 40 points
- Experience fit: 20 points
- Domain alignment: 20 points
- Seniority fit: 10 points
- Availability: 10 points

Interest Score is 0-100 and is extracted from the AI-simulated conversation based on response enthusiasm, availability, compensation fit, and potential red flags.

Combined Score:

```text
Combined Score = (Match Score * 0.6) + (Interest Score * 0.4)
```

## API Reference

- `GET /api/health` - backend health check
- `POST /api/jd/parse` - body `{ "jd_text": "..." }`, returns parsed JD JSON
- `GET /api/candidates` - returns all 55 synthetic candidates
- `POST /api/candidates/match` - body `{ "parsed_jd": {} }`, returns top 15 match results
- `POST /api/outreach/engage` - body `{ "candidate_ids": [], "parsed_jd": {} }`, returns simulated conversations
- `POST /api/pipeline/run` - body `{ "jd_text": "..." }`, runs the complete agent pipeline

## Sample Input/Output

Input:

```text
We are hiring a Senior Backend Engineer to join our growing FinTech team in Bangalore...
Required Skills: Node.js, Python, PostgreSQL, Redis, AWS, microservices...
```

Output shape:

```json
{
  "parsed_jd": {
    "role_title": "Senior Backend Engineer",
    "seniority": "senior",
    "required_skills": ["Node.js", "Python", "PostgreSQL", "Redis", "AWS"],
    "experience_min": 5,
    "experience_max": 8,
    "domain": "FinTech"
  },
  "shortlist": [
    {
      "id": "c010",
      "name": "Saurabh Jain",
      "match_score": 92,
      "interest_score": 90,
      "combined_score": 91,
      "interest_level": "High"
    }
  ],
  "total_candidates_scanned": 55,
  "total_matched": 15,
  "processing_time_seconds": 75
}
```

More examples are in `sample-inputs-outputs.md`.

## Free Tier Usage Notes

Gemini free tier is sufficient for this demo. The app uses `gemini-1.5-flash`, keeps match scoring batched to 4 candidates per call, and adds a 600ms delay before Gemini calls. Current Google AI documentation lists `gemini-1.5-flash` as deprecated but still available on the free tier with 15 requests/minute, 250,000 input tokens/minute, and 50 requests/day. For a larger free daily demo quota, switch the model string in the backend service files to `gemini-2.0-flash` or `gemini-2.5-flash-lite`.

## License

MIT
