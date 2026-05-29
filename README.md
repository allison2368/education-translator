# Explain It Like I'm in 5th Grade
<img width="1124" height="774" alt="image" src="https://github.com/user-attachments/assets/6779a178-5939-4114-b49f-dfcacb59ee29" />

A full-stack GPT wrapper app that uses OpenAI to break down any topic into simple, 5th-grade-friendly explanations with helpful analogies.

Built with the stack from [GPT Wrapper Apps](https://www.gptwrapperapps.com/blog/how-to-make-a-gpt-wrapper-app): **Next.js**, **React**, **Tailwind CSS**, and **Next.js API Routes**.

## Deployed link: https://education-translator.vercel.app/ 


## Features

- Enter any topic and get a structured explanation
- Step-by-step breakdown at a 5th-grade reading level
- 2–3 creative analogies per topic
- Fun facts and a quick brain teaser
- Google Analytics 4 for visitor tracking
- Clean, animated UI with Framer Motion

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example env file and add your keys:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `OPENAI_API_KEY` | Your OpenAI API key ([get one here](https://platform.openai.com/api-keys)) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 Measurement ID (format: `G-XXXXXXXXXX`) |

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Google Analytics Setup

1. Go to [Google Analytics](https://analytics.google.com) and create a property.
2. Create a **Web** data stream for your site.
3. Copy the **Measurement ID** (starts with `G-`).
4. Add it to `.env.local` as `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
5. Deploy and visit your site — data appears in Analytics within 24–48 hours.

Custom events tracked:

- `explanation_generated` — when a user gets a successful explanation
- `explanation_error` — when generation fails

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Add environment variables in the Vercel dashboard (Settings → Environment Variables):

- `OPENAI_API_KEY`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`

## Project Structure

```
src/
├── app/
│   ├── api/explain/route.ts   # OpenAI API endpoint
│   ├── layout.tsx             # Root layout + GA
│   └── page.tsx               # Main page
├── components/
│   ├── TopicExplainer.tsx     # Main form + generation
│   ├── ExplanationResult.tsx  # Formatted output
│   ├── GoogleAnalytics.tsx    # GA4 scripts
│   └── Header.tsx
└── lib/
    ├── openai.ts              # OpenAI client
    ├── prompts.ts             # 5th-grader system prompt
    └── analytics.ts           # Event tracking helper
```

## Tech Stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS 4, Framer Motion, Lucide icons
- **Backend:** Next.js API Routes (serverless)
- **AI:** OpenAI GPT-4o-mini
- **Analytics:** Google Analytics 4
- **Deploy:** Vercel (recommended)
