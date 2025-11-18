# Alvin Frontend (Vite + React)

This package contains the SPA that visualises the Alvin financial insights, originally built during the 2021/22 diploma project at HTBLVA Wien Spengergasse in cooperation with Decoderate e.U.

## Setup

```bash
cd alvin-frontend
npm install
```

## Environment Variables

The app reads its backend URL from Vite's environment system. Copy `env.example` to `.env.local` (or `.env`) in this directory and adjust as needed:

```
VITE_API_BASE_URL=http://localhost:3001
```

Adjust the value if your API runs elsewhere.

## Development

```bash
npm run dev
```

The development server prints the local URL (usually `http://localhost:5173`). API requests forward to `VITE_API_BASE_URL`, so you can switch between environments without touching the source files.

## Build

```bash
npm run build
```

Static assets are emitted into `dist/` and can be served by any static hosting solution.