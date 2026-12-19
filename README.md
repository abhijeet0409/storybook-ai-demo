# Storybook AI Demo
 
A React + TypeScript + Vite component library demonstrating an **AI-assisted workflow for generating Storybook stories and MDX documentation**. Claude was used to analyze existing components and generate stories, edge-case coverage, and documentation — all validated by hand before merging.
 
## Overview
 
This repo contains three UI components — **Button**, **Input**, and **Card** — each with a full Storybook setup:
 
- CSF3-format `.stories.tsx` files covering default, variant, and edge states
- `.mdx` documentation pages generated alongside the stories
- Interactive controls (args/controls) for live prop editing in Storybook
See [`AI_WORKFLOW.md`](./AI_WORKFLOW.md) for a full write-up of how AI was used in this project — the context given to Claude, the prompts, what it generated, and how the output was validated.
 
## Tech Stack
 
| Category | Tools |
|---|---|
| Framework | React 19, TypeScript |
| Build tool | Vite |
| Component workshop | Storybook 10 |
| Linting | Oxlint |
| Testing | Vitest, Playwright, `@storybook/addon-vitest` |
| Storybook addons | `addon-a11y`, `addon-docs`, `addon-mcp`, `@chromatic-com/storybook` |
 
## Getting Started
 
### Prerequisites
 
- Node.js 24 (the same version used by CI)
- npm
### Installation
 
```bash
git clone https://github.com/abhijeet0409/storybook-ai-demo.git
cd storybook-ai-demo
npm ci
```
 
### Run the app
 
```bash
npm run dev
```
 
### Run Storybook
 
```bash
npm run storybook
```
 
Storybook will start at `http://localhost:6006`, where you can browse each component's stories, controls, and generated documentation.
 
### Build
 
```bash
npm run build            # type-check + production build of the app
npm run build-storybook  # static Storybook build
```
 
### Test component stories

```bash
npx playwright install chromium
npm test
```

On Linux CI, use `npx playwright install --with-deps chromium` to include system
libraries. To test with an existing Chromium installation, set
`PLAYWRIGHT_CHROMIUM_EXECUTABLE` to its executable path before running `npm test`.

### Lint
 
```bash
npm run lint
```
 
## Project Structure
 
```
storybook-ai-demo/
├── .github/workflows/    # CI pipeline
├── .storybook/            # Storybook configuration
├── public/                # Static assets
├── src/
│   ├── components/
│   │   ├── Button.tsx and Button.stories.tsx
│   │   ├── Input.tsx, Input.stories.tsx, and Input.mdx
│   │   └── Card.tsx, Card.stories.tsx, and Card.mdx
│   └── stories/          # Storybook example stories
├── AI_WORKFLOW.md          # Documents the AI-assisted generation process
└── package.json
```
 

 
## The AI Workflow (Summary)
 
1. **Tool selection** — Claude was chosen for its ability to read an existing React/TypeScript codebase and produce structured code + docs.
2. **Context** — Claude was given the `Button`, `Card`, and `Input` components plus the existing `Button.stories.tsx` as a style reference.
3. **Task** — Analyze props and meaningful UI states, follow existing Storybook conventions, and generate stories + docs for `Card` and `Input` without inventing unsupported props.
4. **Output** — `Card.stories.tsx`, `Input.stories.tsx`, `Card.mdx`, `Input.mdx`, covering states like Default, With Value, With Image, Required, With Error, Disabled, Loading, and Empty.
5. **Validation** — Generated props were checked against actual component types, the build and Storybook were run locally, and a docs-import bug was fixed by hand.
6. **CI** — Verified with a green GitHub Actions run after pushing.
Full details in [`AI_WORKFLOW.md`](./AI_WORKFLOW.md).
