# Prompt Builder

Turn a rough website idea into a build‑ready, structured prompt (Markdown) — not code and not tool‑specific instructions.

## Quick Start
- `npm install`
- Create `.env` at the project root:
- `GROQ_API_KEY=your_groq_api_key_here`
- `npm run dev` then open `http://localhost:3000`

## How It Works
- Type your idea (≥ 20 chars) and submit
- The app calls `POST /api/improve`
- Server returns `{ improvedPrompt }` (Markdown‑only)
- UI renders the prompt with Copy/Download

## Output Structure
- 1) Project Overview
- 2) Business Goal
- 3) Target Audience
- 4) Core Pages / Sections
- 5) Key Features
- 6) Design & UX Direction
- 7) Technical Requirements
- 8) Tone & Personality
- 9) Success Metrics

## API (Summary)
- Endpoint: `POST /api/improve`
- Request: `{"idea": "..."}` (min 20 characters)
- Response: `{"improvedPrompt": "..."}`
- Rate limit: 20 req/min per IP

## Notes
- Single‑shot: no follow‑ups, no preface/closing, no code fences
- Output starts with: `You are an expert product manager, UX designer, and senior full-stack engineer.`
- Full rules live in `src/lib/systemPrompt.ts`

## Useful Commands
- Lint: `npm run lint`
- Typecheck: `npx tsc --noEmit`
