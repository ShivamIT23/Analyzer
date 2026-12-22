# WordAnalyzer

![WordAnalyzer preview](./public/og-image.png)

A free, fast, privacy-first word counter, character counter, and social media character limit checker built with React and Vite by [Shivam Gupta](https://shivam-gupta.in) ([OpnixLabs](https://opnixlabs.com)).

**Live demo:** [analyzer.shivam-gupta.in](https://analyzer.shivam-gupta.in/)

## Overview

WordAnalyzer is a lightweight single-page web app for instant text analysis in the browser. Type or paste text into the editor to see live word and character counts alongside remaining character budgets for Twitter/X and Facebook.

All analysis runs strictly on the client using React state — no backend, no account, and your text never leaves your device.

## Features

- **Real-time word count** — Splits text on whitespace and ignores empty segments.
- **Real-time character count** — Counts every character, including spaces and punctuation.
- **Social media limit trackers** — Live remaining character counts for **Twitter/X** (280 characters) and **Facebook** (2,200 characters).
- **Over-limit highlighting** — Platform counters turn red when remaining characters drop below `0`.
- **Input validation warnings** — Flags and removes `<script>` tags and replaces `@` symbols with a space, displaying an inline warning message.
- **100% client-side privacy** — Zero server uploads, API calls, or text storage.
- **Responsive layout** — Adapts from a side-by-side desktop view to a stacked layout below `1150px`.
- **SEO & AI discoverability** — Dynamic head metadata and JSON-LD structured data via `react-helmet-async`, static fallbacks in `index.html`, plus `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `humans.txt`, and `site.webmanifest`.

## How Analysis & Validation Work

### Metrics

| Metric | Rule / Limit | Over-Limit Behavior |
| --- | --- | --- |
| **Words** | `text.split(/\s/).filter((word) => word !== "").length` | — |
| **Characters** | `text.length` (UTF-16 code units, including whitespace) | — |
| **Twitter/X** | `280 - characters` (`X_MAX_CHAR`) | Highlighted in red when `< 0` |
| **Facebook** | `2200 - characters` (`FACEBOOK_MAX_CHAR`) | Highlighted in red when `< 0` |

### Input Checks

Handled inside [`src/Components/Container/TextArea.jsx`](./src/Components/Container/TextArea.jsx) on each change event:

- `<script>` — Strips the first occurrence and shows `No <script> tag allowed!`
- `@` — Replaces the first occurrence with a space and shows `No @ symbol allowed!`

## Tech Stack

- **UI:** [React](https://react.dev/) 19 (`react`, `react-dom`)
- **Build Tool:** [Vite](https://vite.dev/) 8 (`@vitejs/plugin-react`)
- **Head / SEO:** [`react-helmet-async`](https://github.com/staylor/react-helmet-async) 3
- **Styling:** Plain CSS (`src/index.css`) with the `Inter` font from Google Fonts
- **Linting:** [ESLint](https://eslint.org/) 10 with React Hooks & React Refresh plugins
- **Hosting:** [Vercel](https://vercel.com/) (`vercel.json`)

## Getting Started

### Prerequisites

Node.js matching the `engines` field in [`package.json`](./package.json):

- `^20.19.0`, `^22.13.0`, or `>=24`

### Installation & Local Development

```bash
git clone https://github.com/ShivamIT23/Analyzer.git
cd Analyzer
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint with unused-directive reporting and `--max-warnings 0` |

## Project Structure

```text
.
├── public/
│   ├── apple-touch-icon.png
│   ├── favicon-32x32.png
│   ├── favicon.ico
│   ├── humans.txt
│   ├── icon-192.png
│   ├── icon-256.png
│   ├── llms-full.txt
│   ├── llms.txt
│   ├── og-image.png
│   ├── robots.txt
│   ├── site.webmanifest
│   └── sitemap.xml
├── src/
│   ├── Components/
│   │   ├── Container/
│   │   │   ├── Container.jsx     # Holds text state and computes word/character counts
│   │   │   ├── Stats.jsx         # Displays Words, Characters, Twitter/X, and Facebook stats
│   │   │   ├── TextArea.jsx      # Controlled textarea with <script> and @ validation
│   │   │   └── Warning.jsx       # Inline validation warning message
│   │   ├── Footer/
│   │   │   └── Footer.jsx        # Copyright notice, limit check note, and ecosystem links
│   │   ├── Header/
│   │   │   ├── BackgroundImage.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Title.jsx
│   │   └── SEO/
│   │       └── SEO.jsx           # react-helmet-async meta tags, OG/Twitter cards, JSON-LD
│   ├── lib/
│   │   ├── constants.js          # FACEBOOK_MAX_CHAR and X_MAX_CHAR limits
│   │   └── seo.js                # Site metadata, ecosystem links, and Schema.org graph
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html                    # Fallback SEO tags, JSON-LD, fonts, and <noscript> copy
├── package.json
├── vercel.json                   # Vercel build config, SPA rewrites, caching, security headers
└── vite.config.js
```

## Configuration

- **Character limits:** Update `FACEBOOK_MAX_CHAR` and `X_MAX_CHAR` in [`src/lib/constants.js`](./src/lib/constants.js). Both the stat counters and the dynamic SEO descriptions read from these constants.
- **Metadata & ecosystem links:** Edit [`src/lib/seo.js`](./src/lib/seo.js) (and keep fallback tags in [`index.html`](./index.html) in sync for non-JavaScript crawlers).

## Deployment

The repository includes [`vercel.json`](./vercel.json) configured for Vercel:

- Runs `npm ci` and `npm run build`, serving `dist/`.
- Enables clean URLs without trailing slashes and rewrites routes to `/index.html`.
- Sets long-term immutable caching for `/assets/*` and explicit `Content-Type` + cache headers for `site.webmanifest`, `llms.txt`, `llms-full.txt`, `humans.txt`, `robots.txt`, and `sitemap.xml`.
- Adds `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` security headers.

## Creator & Ecosystem

Built by **Shivam Gupta** and **OpnixLabs**:

- [Shivam Gupta](https://shivam-gupta.in) — Portfolio & projects
- [OpnixLabs](https://opnixlabs.com) — Official website
- [OpnixLabs India](https://opnixlabs.in) — India portal
- [TrueHook](https://truehook.opnixlabs.com) — TrueHook by OpnixLabs
- [NoAppMusic](https://noappmusic.online) — NoAppMusic online platform
