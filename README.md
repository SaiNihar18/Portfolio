# Sai Nihar Kunala - Portfolio

A personal portfolio built with React, TypeScript, Vite, Tailwind CSS, and shadcn-ui.

## Tech Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS + shadcn-ui (Radix UI)
- React Router
- Vitest + Testing Library
- ESLint

## Features

- Responsive single-page portfolio layout
- Light/dark theme toggle with persisted preference
- Sections for About, Education, Skills, Projects, Research, Certifications, Resume, and Contact
- Social links and project links
- Resume preview/download section

## Local Development

### Prerequisites

- Node.js 18+
- npm 9+

### Run Locally

```bash
git clone <YOUR_REPOSITORY_URL>
cd Portfolio
npm install
npm run dev
```

Dev server runs at `http://localhost:8080`.

## Scripts

```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run preview    # Preview production build locally
npm run lint       # Lint the project
npm run test       # Run tests once
npm run test:watch # Run tests in watch mode
```

## Project Structure

```text
src/
	assets/              Static assets (images, resume)
	components/
		sections/          Portfolio section components
		ui/                Reusable shadcn-ui components
	hooks/               Custom hooks
	lib/                 Utility helpers
	pages/               Route/page components
```

## Deployment

This project is ready for Vercel deployment.

- Build command: `npm run build`
- Output directory: `dist`

If deploying on Vercel, keep the root directory as this repository root.

## Pre-Publish Safety Checklist

- No API keys or secrets are committed
- `.env` files are ignored by `.gitignore`
- Generated folders like `node_modules` and `dist` are ignored
- Lint, build, and tests pass before pushing

Recommended before each push:

```bash
npm run lint && npm run build && npm run test
```

## License

© 2026 Sai Nihar Kunala. All rights reserved.
