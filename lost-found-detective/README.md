# Lost & Found Detective — Frontend-only prototype

A complete React + Vite + TypeScript frontend prototype. No authentication, backend, database, API keys or server required.

## Run locally

1. Install Node.js 18+.
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`. Deploy that folder to Vercel, Netlify, GitHub Pages or Cloudflare Pages as a static site. For Vercel/Netlify, the build command is `npm run build` and output directory is `dist`.

## Included

- Dashboard with demo analytics and activity feed
- Lost and found item directories, search and filters
- Lost/found report forms with local image previews
- LocalStorage persistence
- Heuristic matching engine with weighted scores
- Animated multi-agent workflow simulation
- Match center with evidence breakdown
- Ownership verification questionnaire
- Recovery status management
- Reset demo data action

## Important prototype limitations

- AI agents are simulated in the browser; no real LLM or computer vision model is called.
- The image score is a demo heuristic based on category, not actual visual embeddings.
- Data is saved in the current browser's LocalStorage and does not sync between users/devices.
- Uploaded images are previewed locally. They are not uploaded to cloud storage.
- Verification answers are not proof of ownership. A real deployment needs human review and secure backend workflows.
- Demo seed records are illustrative. Replace them with your own test data before presenting.

## Customization

- `src/data/mockData.ts`: demo records
- `src/services/matchingEngine.ts`: matching weights and heuristic scoring
- `src/services/agentSimulator.ts`: agent steps and verification prompts
- `src/styles.css`: complete UI styling
