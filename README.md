# Builder AI — AI Website Builder

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Add%20URL-brightgreen?style=for-the-badge)](https://your-live-demo-url.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

> **Describe what you need, preview instantly, and export production-ready React + Tailwind CSS code in real time.**

---

## Project Overview

**Builder AI** is a web-based AI Website Builder designed to let users generate, customize, preview, and export modern React websites from natural language prompts.

The application provides an authenticated workspace with project management, a live in-browser code/preview environment powered by Sandpack, iterative prompt-based editing, one-click publishing, and full `.zip` project export with automatic npm dependency detection. It currently runs with a built-in Axios mock adapter (`localStorage`-backed) so the frontend can be explored and tested out of the box without a separate backend server, while remaining ready to connect to a REST API via environment configuration.

---

## Features

- **Authentication & Route Protection**: Login and registration flows built with `react-hook-form`, protected routes (`AuthLayout`), and guest-only routes (`GuestLayout`).
- **Prompt-Driven Project Generation**: Create new website projects from natural language descriptions and iterate on them through a conversational chat interface.
- **In-Browser Live Sandbox**: Real-time code editing and live preview support via `@codesandbox/sandpack-react`.
- **Automatic Dependency Detection**: Scans generated JSX/JS imports (`detectDependencies`) to resolve third-party npm packages automatically.
- **One-Click ZIP Export**: Downloads a complete, runnable Vite + React + Tailwind CSS project archive (`exportProjectZip`) using `jszip` and `file-saver`.
- **Zero-Backend Demo Mode**: Built-in Axios mock adapter (`src/api/api.js`) with `localStorage` persistence for instant local testing and recruiter evaluation.

> **Note on Current Status**: Authentication UI, routing, mock API layer, Sandpack dependency utilities, and ZIP export are implemented. `HomePage`, `BuilderPage`, and `PreviewPage` are currently scaffolded and under active development.

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 19, Vite 8, React Router 8 |
| **Styling** | Tailwind CSS 4 (`@tailwindcss/vite`) |
| **In-Browser Sandbox** | `@codesandbox/sandpack-react` |
| **Forms & Validation** | `react-hook-form` |
| **HTTP & Mock API** | `axios` (with custom `localStorage` mock adapter) |
| **Export & Utilities** | `jszip`, `file-saver`, `lodash.debounce`, `moment` |
| **Icons & Notifications** | `lucide-react`, `react-hot-toast` |
| **Linting** | `oxlint` |

---

## Screenshots

> Replace the placeholder paths below with actual screenshots (e.g., stored in `docs/screenshots/`) before submitting or sharing your portfolio.

| Login / Auth Screen | Dashboard / Home |
| :---: | :---: |
| ![Auth Screen](docs/screenshots/auth-page.png) | ![Home Page](docs/screenshots/home-page.png) |

| AI Builder & Live Preview | Exported Project |
| :---: | :---: |
| ![Builder Page](docs/screenshots/builder-page.png) | ![Preview Page](docs/screenshots/preview-page.png) |

---

## Live Demo

- **Deployed App**: [https://your-live-demo-url.com](https://your-live-demo-url.com) *(replace with your Vercel / Netlify / Render URL)*
- **Demo Mode**: Works immediately with pre-seeded sample projects (`SaaSify Landing Page`, `Personal Portfolio`) stored in browser `localStorage`.

---

## Installation Steps

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (included with Node.js)

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/princeteli/AI_Website_Builder.git
   cd AI_Website_Builder/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** *(optional — see [Environment Variables](#environment-variables))*
   ```bash
   cp .env.example .env
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Visit the local URL printed by Vite (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run build` | Builds the application for production into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs `oxlint` across the frontend codebase |

---

## Environment Variables

Create a `.env` file inside the `frontend/` directory if connecting to a custom backend API.

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `VITE_BASE_URL` | No | `""` | Base URL for the backend API (e.g., `http://localhost:5000`). When omitted, the app uses its built-in mock Axios adapter. |

Example `frontend/.env`:

```env
VITE_BASE_URL=http://localhost:5000
```

---

## Project Structure

```text
AI_Website_Builder/
├── README.md
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── public/
    └── src/
        ├── api/          # Axios instance & mock API adapter
        ├── assets/       # Static assets
        ├── components/   # Auth forms, branding panel, loading UI
        ├── context/      # Global React context
        ├── hooks/        # Custom hooks (useAuthHook)
        ├── layout/       # AuthLayout & GuestLayout route wrappers
        ├── pages/        # AuthPage, HomePage, BuilderPage, PreviewPage, PublishPage
        └── utils/        # Sandpack dependency detection & ZIP export
```
