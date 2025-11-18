# Alvin Finance Dashboard

This repository preserves the *Alvin* diploma project that was delivered during the 2021/22 school year at HTBLVA Wien Spengergasse. The work was carried out in close cooperation with Decoderate e.U. The original team — [Marko Cvejic](https://github.com/immxrko), [Antonio Beslic](https://github.com/thisisistoni), Srdjan Jankovic, and David Jovic — designed a MERN-stack application that helps young adults understand their recurring expenses. The codebase was reassembled here in 2025 so it can be explored, while staying true to the original implementation. Although the product is far from market ready, it represents our first steps with a completely new tech stack and captures the lessons we learned along the way.

## Repository Structure

- `alvin-backend/` – Express + MongoDB API for authentication, transaction imports, and analytics
- `alvin-frontend/` – Vite/React single-page app that consumes the backend
- `docs/` – Diploma thesis material, including the original documentation

## Preview

![Landing page preview](docs/screenshot_1.png)

## Quick Start

### Requirements

- Node.js 18 or newer
- npm 8 or newer
- A MongoDB instance (local or hosted)

### Backend (API)

1. `cd alvin-backend`
2. `npm install`
3. Copy `env.example` to `.env` and fill in the required values (see [`alvin-backend/README.MD`](alvin-backend/README.MD) for details)
4. `npm start`

### Frontend (Web App)

1. `cd alvin-frontend`
2. `npm install`
3. Copy `env.example` to `.env.local` (or `.env`) and set `VITE_API_BASE_URL` (see [`alvin-frontend/README.md`](alvin-frontend/README.md))
4. `npm run dev`

Both services default to local development settings. You can point the frontend at any running backend by adjusting the environment variables.

## Features & Limitations

**What works today**
- Manual CSV import of banking transactions (prototype supports the formats described in the diploma thesis)
- Detection of recurring expenses and estimation of the next due date
- Two-factor authentication during login (speakeasy secret + QR code)
- Email contact form (Nodemailer service account)

**Known limitations**
- CSV schema must match the documented layouts; Revolut and other exports may need manual mapping tweaks
- No automated tests, no production deployment strategy, and only basic error handling
- Authentication/session management is cookie-based with a 24h lifetime and has not been hardened for production security
- UI flows were built for a diploma demo; accessibility, responsiveness, and empty/error states are minimal

## Credits & Attribution

- Concept, implementation, and diploma thesis: Marko Cvejic, Antonio Beslic, Srdjan Jankovic, David Jovic (HTBLVA Wien Spengergasse, 2021/22) in cooperation with Decoderate e.U.
- Roles within the diploma project (summarised from the original thesis in `docs/`):
  - **[Marko Cvejic](https://github.com/immxrko)** – Led the SPA design, frontend implementation, and security integrations such as JWT and two-factor authentication.
  - **David Jovic** – Focused on secure transaction imports, backend processing, and handling of banking partner integrations.
  - **[Antonio Beslic](https://github.com/thisisistoni)** – Researched and implemented the detection and prediction of recurring fixed costs based on uploaded transactions.
  - **Srdjan Jankovic** – Built the notification channels, email workflows, and supporting infrastructure for timely user alerts.
- Documentation assets are excerpted verbatim from the original thesis in `docs/`.

