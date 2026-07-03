# YouTube Privacy Hub

A Product Management case study proposing a redesigned privacy and consent experience for YouTube aligned with India's Digital Personal Data Protection (DPDP) Act, 2023.

![Project screenshot](./public/logo.svg)

## Badges

- ![Next.js](https://img.shields.io/badge/Next.js-15-black)
- ![React](https://img.shields.io/badge/React-19-blue)
- ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
- ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-teal)
- ![Vercel](https://img.shields.io/badge/Vercel-ready-black)
- ![MIT License](https://img.shields.io/badge/License-MIT-green)
- ![Responsive](https://img.shields.io/badge/Responsive-Yes-brightgreen)
- ![Accessibility](https://img.shields.io/badge/Accessibility-WCAG-blue)

## Project Overview

The YouTube Privacy Hub is a polished frontend prototype built to centralize consent and privacy controls in a modern, trustworthy UI. It demonstrates how users can review permissions, manage data history, control ad personalization, request exports, and delete personal data from one cohesive hub.

This prototype is designed for a Product Management internship assignment and highlights product thinking, regulatory awareness, UI design, and usability.

## Assignment Context

This project was created for a Product Management internship assignment for Vedantu. It is a portfolio-grade front-end prototype that showcases user empathy, privacy-centered product strategy, and compliance with DPDP principles. The experience is crafted to feel realistic, intuitive, and ready for presentation to product leadership.

## Problem Statement

Privacy settings are often scattered, hard to navigate, and written in technical language. Users struggle to find controls for watch history, search history, ad personalization, and data deletion.

The YouTube Privacy Hub centralizes these controls into a single intuitive workflow, removing friction and improving transparency.

## Solution Overview

The prototype includes:

- Consent Center
- Privacy Dashboard
- Watch History Management
- Search History Management
- Personalized Ads Control
- Download Data Request
- Delete Data Request
- Privacy Score
- Activity Timeline
- Child Protection Guidance
- Settings

## Features

| Feature | Description | Status |
|---|---|---|
| Central dashboard | Unified privacy health summary and actions | Complete |
| Consent controls | Manage watch, search, ads, analytics, and voice permissions | Complete |
| History management | Pause and clear watch and search history | Complete |
| Personalized ads | Turn ad personalization on or off | Complete |
| Data export | Request a mock personal data export | Complete |
| Data deletion | Initiate a delete request with confirmation | Complete |
| Privacy score | Scorecard with recommendations and visual ring | Complete |
| Activity timeline | Timeline of recent privacy actions | Complete |
| Child protection | Clear guidance for family-focused users | Complete |
| Settings | Language, theme, and preference controls | Complete |

## Technology Stack

| Technology | Purpose | Official Website |
|---|---|---|
| Next.js | App framework | https://nextjs.org |
| React | UI library | https://react.dev |
| TypeScript | Static typing | https://www.typescriptlang.org |
| Tailwind CSS | Styling | https://tailwindcss.com |
| shadcn/ui | Design system pattern | https://ui.shadcn.com |
| Framer Motion | Animations | https://www.framer.com/motion |
| Lucide React | Icons | https://lucide.dev |
| React Hook Form | Form management | https://react-hook-form.com |
| Zod | Schema validation | https://zod.dev |
| Recharts | Charts | https://recharts.org |
| Vercel | Deployment | https://vercel.com |

## Folder Structure

- `app/` — Application routes and page layout.
- `components/` — Reusable components organized by feature.
- `hooks/` — Client hooks for theme, consent, privacy, and persistence.
- `lib/` — Shared utilities, routes, constants, analytics, and mock data.
- `types/` — TypeScript models for data contracts.
- `data/` — Realistic JSON mock datasets.
- `styles/` — Theme utilities and custom CSS.
- `docs/` — Product documentation and strategy artifacts.
- `prototype/` — Prototype diagrams, flows, and wireframes.
- `public/` — Static assets and icons.

## Installation

```bash
git clone https://github.com/yourusername/youtube-privacy-hub.git
cd youtube-privacy-hub
npm install
```

## Running Locally

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build

```bash
npm run build
```

## Production

```bash
npm start
```

## Lint

```bash
npm run lint
```

## Deployment

This project is configured for Vercel deployment with a standard Next.js build pipeline.

## Mermaid Flow Diagram

```mermaid
flowchart TD
  User --> Welcome
  Welcome --> Consent
  Consent --> PrivacyDashboard
  PrivacyDashboard --> WatchHistory
  PrivacyDashboard --> SearchHistory
  PrivacyDashboard --> PersonalizedAds
  PrivacyDashboard --> DownloadData
  PrivacyDashboard --> DeleteData
  PrivacyDashboard --> Success
```

## Mermaid Architecture Diagram

```mermaid
flowchart TD
  User --> Frontend
  Frontend --> ConsentManager
  Frontend --> PrivacyDashboard
  Frontend --> MockDataLayer
  Frontend --> Analytics
```

## Product Workflow

```mermaid
flowchart TD
  Research --> Problem
  Problem --> Users
  Users --> CurrentExperience
  CurrentExperience --> Solution
  Solution --> Prototype
  Prototype --> Metrics
  Metrics --> Dashboard
  Dashboard --> Rollout
  Rollout --> Launch
```

## Future Scope

- AI Privacy Assistant
- Privacy recommendations
- Family privacy mode
- Multi-language support
- Accessibility improvements
- International compliance support

## Author

**Pritam Ghosh** — Product Management Internship Assignment

## License

MIT
