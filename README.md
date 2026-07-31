<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/header/graph.svg?title=Future%20Modern&subtitle=The%20world%27s%20first%20Venture%20Labor%20Cooperative&logo=react&mode=dark&theme=zinc&accent=ec4899&titleColor=ffffff&subtitleColor=a1a1aa" />
    <img alt="Future Modern" src="https://shieldcn.dev/header/graph.svg?title=Future%20Modern&subtitle=The%20world%27s%20first%20Venture%20Labor%20Cooperative&logo=react&mode=light&theme=zinc&accent=be185d&titleColor=18181b&subtitleColor=52525b" />
  </picture>
</p>

<p align="center">
  <a href="https://afuturemodern.com"><img src="https://shieldcn.dev/github/stars/yogabayusavira/afuturemodern-landing.svg?variant=secondary&label=Stars" alt="GitHub stars" /></a>
  <a href="https://afuturemodern.com"><img src="https://shieldcn.dev/github/last-commit/yogabayusavira/afuturemodern-landing.svg?variant=secondary&label=Last%20commit" alt="Last commit" /></a>
  <a href="https://afuturemodern.com"><img src="https://shieldcn.dev/badge/website-afuturemodern.com-ec4899.svg?variant=secondary" alt="Website" /></a>
  <a href="https://github.com/yogabayusavira/afuturemodern-landing"><img src="https://shieldcn.dev/badge/PRs-welcome-brightgreen.svg?variant=secondary" alt="PRs welcome" /></a>
</p>

---

**Future Modern** is a **member-owned cooperative network** for creative talent and service clients. We operate on a Venture Labor model: workers earn equity and token rewards ($BUILD) instead of just gig pay. The mission is to capture surplus value and return it to the people who create it.

> 1,000+ member network. Building publicly. Workers built it — workers own it.

## The Model

| Concept | Detail |
|---|---|
| **Revenue waterfall** | 85% to direct labor, 12% to active administration, 3% to cooperative treasury |
| **$BUILD token** | Fixed supply, 95% distributed to members |
| **Governance** | Democratic — members vote, moderate, and earn equity. Membership is earned, not sold |
| **Values** | Provenance, Discernment, Equity |

Future Modern serves artists, engineers, designers, athletes, and knowledge workers through managed services ($BUILD Services), a talent marketplace, and product ventures (XR experiences, AR hardware). It positions itself as the worker-owned alternative to platforms like Upwork and Fiverr — offering ownership, curation, and shared upside instead of transactional gigs.

---

## Tech Stack

<p align="center">
  <img src="https://shieldcn.dev/badge/React-19-61dafb.svg?variant=secondary&logo=react" alt="React 19" />
  <img src="https://shieldcn.dev/badge/TypeScript-3178c6.svg?variant=secondary&logo=typescript" alt="TypeScript" />
  <img src="https://shieldcn.dev/badge/Vite-5-646cff.svg?variant=secondary&logo=vite" alt="Vite 5" />
  <img src="https://shieldcn.dev/badge/GSAP-3-88ce02.svg?variant=secondary" alt="GSAP 3" />
  <img src="https://shieldcn.dev/badge/Express-5-000000.svg?variant=secondary&logo=express" alt="Express 5" />
  <img src="https://shieldcn.dev/badge/Resend-000000.svg?variant=secondary" alt="Resend" />
</p>

| Layer | Technology |
|---|---|
| UI | React 19 + TypeScript |
| Bundler | Vite 5 |
| Animation | GSAP 3 |
| Server | Express 5 (Node.js) |
| Email | Resend |
| File uploads | Multer |
| Dev runner | Concurrently |
| Deployment | Nixpacks / Docker-ready |

---

## Getting Started

### Prerequisites

- Node.js >= 20 (see [`.nvmrc`](.nvmrc))
- npm

### Install

```bash
npm install
```

### Environment variables

Copy the template and fill in your values:

```bash
cp .env.example .env
```

| Variable | Required | Description |
|---|---|---|
| `VITE_APP_NAME` | No | Display name (default: `Future Modern`) |
| `VITE_APP_URL` | No | Public URL used in client code |
| `RESEND_API_KEY` | **Yes** | Resend API key for outbound email |
| `RESEND_FROM_EMAIL` | **Yes** | Sender address (`Name <addr@domain.com>`) |
| `TALENT_APPLICATIONS_EMAIL` | **Yes** | Inbox for talent applications |
| `FIND_TALENT_EMAIL` | **Yes** | Inbox for "find talent" enquiries |
| `BUILD_TEAM_EMAIL` | **Yes** | Inbox for build-team enquiries |

> **Never commit `.env`** — it is already in `.gitignore`.

### Run (dev)

Starts the Vite dev server and the Express API server concurrently:

```bash
npm run dev
```

- Frontend → `http://localhost:5173`
- API server → port defined in `server/index.js`

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Vite + Express in watch mode |
| `npm run dev:client` | Vite only |
| `npm run dev:server` | Express only |
| `npm run build` | Production bundle → `dist/` |
| `npm run preview` | Preview production build locally |
| `npm start` | Start Express server (serves built `dist/`) |
| `npm run start:prod` | Same as `start` with `NODE_ENV=production` |

---

## Project Structure

```
afuturemodern-landing/
├── src/
│   ├── App.tsx              # Root component & page composition
│   ├── style.css            # Global styles & design tokens
│   ├── components/
│   │   ├── ProjectModal.tsx # Project showcase modal
│   │   ├── TalentModal.tsx  # Talent application modal
│   │   └── ScrollCue.tsx    # Scroll indicator component
│   └── hooks/               # Custom React hooks
├── server/
│   └── index.js             # Express API (email endpoints)
├── public/                  # Static assets served by Vite
├── uploads/                 # Temp storage for Multer uploads (git-ignored)
├── dist/                    # Production build output (git-ignored)
├── index.html               # Vite HTML entry point
├── vite.config.ts
├── nixpacks.toml            # Nixpacks deployment config
└── .env                     # Local secrets (git-ignored)
```

---

## Deployment

The project ships a [`nixpacks.toml`](nixpacks.toml) and a [`.dockerignore`](.dockerignore), making it compatible with:

- **Railway / Render / Fly.io** (Nixpacks auto-detected)
- Any Docker-based host (`npm run build && npm run start:prod`)

Set all environment variables listed above in your hosting provider's secrets manager before deploying.

---

<p align="center">
  <sub>Built by workers. Owned by workers.</sub>
</p>
