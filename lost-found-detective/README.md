# FindIt AI — Lost & Found Detective

FindIt AI is a frontend demo for reconnecting people with belongings on a campus. It turns lost and found reports into a searchable dashboard, compares potential matches, and guides an ownership-verification and recovery workflow.

## Problem

Lost-and-found reports are often scattered across messages and notice boards. Item owners and finders struggle to compare descriptions, locations, and timing consistently.

## Solution

FindIt AI provides a single workspace where users can submit reports, review likely matches, inspect supporting evidence, verify ownership details, and mark items recovered.

## Key features

- Lost and found report forms with image previews
- Search and filters for item directories
- Weighted heuristic matching with per-category evidence scores
- Clear match explanations
- Simulated multi-agent analysis workflow
- Ownership verification questionnaire
- Local demo data and recovery status management

## Technology stack

- React 18
- Vite 5
- TypeScript
- React Router
- Framer Motion
- Lucide icons
- Tailwind CSS configuration and custom CSS

## Installation

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

For a production build:

```bash
npm run build
npm run preview
```

## Demo workflow

1. Open **Lost items** or **Found items**.
2. Create a report or select an existing sample item.
3. Choose **Find matches** to start the simulated agent workflow.
4. Open **Match center** to compare evidence and confidence.
5. Use **Ownership verification** to record demo answers.
6. Confirm recovery to update both reports.

Use **Reset demo data** to restore the original seed records.

## Architecture overview

- `src/App.tsx`: application routes and UI
- `src/data/mockData.ts`: demo items
- `src/services/storage.ts`: browser-local persistence
- `src/services/matchingEngine.ts`: deterministic heuristic matching
- `src/services/agentSimulator.ts`: simulated workflow steps and questions
- `src/types.ts`: shared TypeScript types
- `src/styles.css`: application styling

## Demo limitations

The agent activity, match scores, and image score are browser-side simulations. This project does not call an LLM or computer-vision service and does not perform real visual recognition.

Reports and answers are stored in LocalStorage in the current browser. Images are previewed locally and are not uploaded. Verification answers are demo content, not proof of ownership. A production deployment would require authentication, authorization, secure storage, moderation, and human-reviewed handover procedures.
