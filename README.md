# Siddharth AI Portfolio — TensorPass AI Connect

A one-page portfolio AI assistant for **Siddharth Singh Sengar**, built with React, Vite, TypeScript, and TensorPass AI Connect.

Visitors can browse projects locally or ask the AI Connect assistant about Siddharth’s work. The assistant uses a read-only local `search_projects` tool so project answers are grounded in the portfolio data shown on the page instead of invented details.

## What is included

- Real `@tensorpass/aiconnect` client and `@tensorpass/aiconnect-react` inline chat
- Local AI Connect tools:
  - `search_projects` — searches project titles, summaries, categories, stacks, and highlights
  - `get_profile_links` — returns public GitHub, portfolio, LinkedIn, and LeetCode links
- Six featured projects: AI Resume Analyzer, Enterprise RAG Platform, Workforce Resource Portal, ShopBase E-commerce, Real-Time Chat Engine, and Algo Trading & Market Making
- Local project search and category filters using the same search logic as the AI tool
- Suggested recruiter questions that open the assistant and ask through the AI Connect module
- Architecture section explaining the visitor-account model and tool grounding
- Honest setup state when no TensorPass site key is configured

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Test and build

```bash
npm test
npm run build
npm run preview
```

## TensorPass site key

The app reads the site key from:

```bash
VITE_TENSORPASS_SITE_KEY=tpk_...
```

Copy `.env.example` to `.env.local` and replace the placeholder with a real TensorPass site key for the deployed domain.

A site key is created after signing in to TensorPass. It enables TensorPass free answers when available. Without a site key, this build still shows the portfolio and the real AI Connect chat UI, but free answers are unavailable and a visitor may need to connect their own AI account or AI Wallet before the assistant can answer.

Do not put a provider API key in this frontend. AI Connect is designed for the visitor’s own AI account model.

## Project structure

```text
src/
  App.tsx       Page, AI Connect chat, local tools, project search UI
  data.ts       Profile, skills, projects, suggested questions
  main.tsx      AiConnect client and AiConnectProvider setup
  search.mjs    Shared project search logic
  styles.css    Responsive one-page design
tests/
  search.test.mjs
```

## Links

- GitHub: https://github.com/mpca100-gif
- Portfolio: https://siddharth12312-github-io.vercel.app/
- LinkedIn: https://www.linkedin.com/in/siddharthsengar-iitp
- LeetCode: https://leetcode.com/u/sidpratap3456/
