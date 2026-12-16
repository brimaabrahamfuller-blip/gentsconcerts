# GentsConcerts

Discover, host, and manage events in Liberia.

[![Live demo](https://img.shields.io/badge/live%20demo-gentsconcerts.netlify.app-FEECCD?style=flat&labelColor=031B38)](https://gentsconcerts.netlify.app/events)
[![Latest release](https://img.shields.io/github/v/release/brimaabrahamfuller-blip/gentsconcerts?display_name=tag&include_prereleases=true)](https://github.com/brimaabrahamfuller-blip/gentsconcerts/releases)
[![Issues](https://img.shields.io/github/issues/brimaabrahamfuller-blip/gentsconcerts)](https://github.com/brimaabrahamfuller-blip/gentsconcerts/issues)

GentsConcerts is a Liberia-focused event discovery and ticketing platform for attendees, organizers, and local communities. The project helps people find upcoming events, understand ticket options, and gives approved organizers tools to publish and manage events.

**Try the public event catalogue:** [gentsconcerts.netlify.app/events](https://gentsconcerts.netlify.app/events)

The catalogue can be browsed without an account. Sign-in remains required for ticket purchases and account-only features.

Status: **Active development** · JavaScript · React Native · Expo

---

## Table of contents

- [About](#about)
- [Demo](#demo)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Install](#install)
  - [Environment variables](#environment-variables)
  - [Running locally](#running-locally)
  - [Building for production](#building-for-production)
- [API contract](#api-contract)
- [Folder structure](#folder-structure)
- [Testing & linting](#testing--linting)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License & attribution](#license--attribution)
- [Contact](#contact)
- [Community health](#community-health)

---

## About

GentsConcerts is built for a practical local need: making events easier to discover and helping organizers reach attendees through a focused digital platform. This repository contains the Expo/React Native client, exported to web, and communicates with the [GentsConcerts backend API](https://gentsconcerts-backend.onrender.com) (Node.js/Express + MongoDB, deployed on Render).

---

## Demo

- Live site: [gentsconcerts.netlify.app](https://gentsconcerts.netlify.app)
- Backend API: [gentsconcerts-backend.onrender.com](https://gentsconcerts-backend.onrender.com)
- Public event preview: [gentsconcerts.netlify.app/events](https://gentsconcerts.netlify.app/events)

### Live preview

The screenshot below shows the deployed application entry point. Use the [public event preview](https://gentsconcerts.netlify.app/events) to browse the catalogue without creating an account.

![GentsConcerts live authentication entry](docs/screenshots/gentsconcerts-live-entry.jpg)

> The public `/events` route lets visitors browse the event catalogue without an account. Sign-in remains required before purchasing tickets or using account-only features.

If you find the project useful, please [star the repository](https://github.com/brimaabrahamfuller-blip/gentsconcerts) and share focused feedback through [Issues](https://github.com/brimaabrahamfuller-blip/gentsconcerts/issues) or [Discussions](https://github.com/brimaabrahamfuller-blip/gentsconcerts/discussions).

---

## Features

- View upcoming events by category and location
- Event details with flyer images, description, dates, and venue info
- User authentication (sign up / login / profile), with role-based dashboards
- Organizer ("host") dashboard: create and manage events, view attendees
- Search, filters, and sorting for event discovery
- Responsive UI for desktop, mobile web, and native (iOS/Android via Expo)

> Some features above are in active development — see [Known issues](#known-issues) below.

---

## Tech stack

- **Framework:** React Native via [Expo](https://expo.dev), exported to web with `expo export --platform web`
- **Language:** JavaScript
- **App code location:** `gentsconcerts-app/` (see [Folder structure](#folder-structure))
- **Backend:** Node.js / Express, MongoDB — separate repo/service, deployed on [Render](https://render.com)
- **Email:** [Resend](https://resend.com)
- **Frontend hosting:** [Netlify](https://netlify.com)
- **State management:** React Context API and Async Storage
- **Styling:** React Native StyleSheet

---

## Getting started

### Prerequisites

- Node.js >= 18
- npm >= 8
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli` or use `npx expo`)
- Access to the backend API (development/staging/production URL)

### Install

Clone the repository and install dependencies inside the app folder:

```bash
git clone https://github.com/brimaabrahamfuller-blip/gentsconcerts.git
cd gentsconcerts/gentsconcerts-app
npm install
```

### Environment variables

Create a `.env` file inside `gentsconcerts-app/` with the variable used by the app configuration:

```
EXPO_PUBLIC_API_URL=https://gentsconcerts-backend.onrender.com/api
```

Expo exposes variables prefixed with `EXPO_PUBLIC_` to the application at build time. The app falls back to the same API URL when this variable is not set.

### Running locally

```bash
cd gentsconcerts-app
npx expo start
```

- Press `w` to open in a web browser
- Press `a` / `i` to open in an Android/iOS simulator (if configured)

### Building for production

The site is currently built and deployed via Netlify using:

```bash
npm install && npx expo export --platform web
```

- **Base directory:** `gentsconcerts-app`
- **Publish directory:** `gentsconcerts-app/dist`

(as configured in `netlify.toml`)

To build locally and inspect the output before pushing:

```bash
cd gentsconcerts-app
npm install
npx expo export --platform web
```

---

## API contract

The frontend talks to the GentsConcerts backend at `API_BASE_URL`. Key endpoints in use include:

- `GET /api/events` — list events
- `GET /api/events/host/my-events` — events for the logged-in organizer
- `POST /api/auth/register` — sign up
- `POST /api/auth/login` — log in
- `GET /health` — backend health check

> Keep this section in sync with the backend repo's actual routes as they evolve.

---

## Folder structure

```
gentsconcerts/
├── gentsconcerts-app/       # Expo/React Native app (this is what gets built & deployed)
│   ├── screens/             # App screens (e.g. OwnerDashboardScreen.js, LoginScreen.js, TicketsScreen.js)
│   ├── components/          # Shared/reusable UI components
│   ├── assets/              # Images, fonts, logo, etc.
│   ├── app.json / app.config.js
│   └── package.json
├── netlify.toml             # Netlify build config (base/publish dirs, build command)
└── README.md
```

> Update this tree as the app grows — this reflects the structure referenced in build configs and recent fixes.

---

## Testing & linting

(Add test/lint commands here once configured, e.g.)

```bash
npm run lint
npm test
```

---

## Deployment

- **Frontend:** Auto-deploys to [Netlify](https://netlify.com) on push to `main`. Build command and publish directory are defined in `netlify.toml` (see [Building for production](#building-for-production)).
- **Backend:** Deploys separately on [Render](https://render.com) from the backend repo/service. Make sure backend `package.json` and lockfile are kept in sync with actual dependencies used in code (missing packages like `resend` or `expo-sharing` have previously caused deploy crashes/build failures).

---

## Known issues

- Some dashboard buttons (including logout) are currently non-functional.
- Header logo is a placeholder SVG pending a real logo asset.
- Home screen hero banner is planned to become a side-sliding sponsored-events carousel.

---

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before starting work.

1. Open or select an issue for the change.
2. Create a focused feature branch.
3. Make changes inside `gentsconcerts-app/` when working on the frontend.
4. Run `npm --prefix gentsconcerts-app test`.
5. Open a pull request against `main` with validation notes and screenshots for visual changes.

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md) and report security vulnerabilities using [SECURITY.md](SECURITY.md).

---

## License & attribution

("All rights reserved" product of NextGentsTechFirmInc.)

---

## Contact

For questions about this project, reach out to the GentsConcerts team via email @: gentsconcerts@gmail.com.

---

## Community health

- [Contributing guide](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
- [Report a bug](https://github.com/brimaabrahamfuller-blip/gentsconcerts/issues/new?template=bug_report.md)
- [Request a feature](https://github.com/brimaabrahamfuller-blip/gentsconcerts/issues/new?template=feature_request.md)
- [Start a Discussion](https://github.com/brimaabrahamfuller-blip/gentsconcerts/discussions)
