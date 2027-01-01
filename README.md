# Sinhala Unicode Converter

A collection of real-time Sinhala transliteration tools built with React. Convert between Singlish, Sinhala Unicode, and FMAbhaya legacy font encodings directly in the browser.

**Live demo:** <https://sinhala.prabhashlk.com/>

## Converters

- **Singlish → Unicode (UCSC Scheme)** — Transliterate Singlish text based on the University of Colombo School of Computing scheme.
- **Singlish → Unicode (Helakuru Phonetic Scheme)** — Transliterate Singlish text using the Helakuru phonetic keyboard layout.
- **Unicode → FMAbhaya** — Convert Sinhala Unicode text to FMAbhaya font encoding.
- **FMAbhaya → Unicode** — Convert FMAbhaya font text back to Sinhala Unicode.

## Tech Stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- [React Router](https://reactrouter.com/) 7
- [React Bootstrap](https://react-bootstrap.github.io/) with [Bootstrap](https://getbootstrap.com/) 5
- [Font Awesome](https://fontawesome.com/) 7

## Getting Started

Requires Node.js `20.19+` or `22.12+`.

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (default: <http://localhost:5173>).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm start` | Alias for `npm run dev` |
| `npm run build` | Build the production bundle to `build/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
.
├── index.html              # Vite HTML entry
├── public/                 # Static assets (manifest, robots.txt)
├── src/
│   ├── App.jsx             # Routes
│   ├── Home.jsx            # Converter selection page
│   ├── components/         # Shared UI components
│   └── *Converter pages*   # Converter implementations
└── vite.config.js
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/ucsc` | Singlish → Unicode (UCSC Scheme) |
| `/helakuru` | Singlish → Unicode (Helakuru Phonetic Scheme) |
| `/toabhaya` | Unicode → FMAbhaya |
| `/tounicode` | FMAbhaya → Unicode |

## Deployment

The site is deployed manually to GitHub Pages via `.github/workflows/deploy-pages.yml` (Actions → **Deploy to GitHub Pages** → **Run workflow**). Pushing to `main` only updates the source and does not deploy.

- **Pages source:** Settings → Pages → Build and deployment → Source: GitHub Actions
- **Custom domain:** `sinhala.prabhashlk.com` (configured in Settings → Pages → Custom domain, with DNS CNAME at Cloudflare pointing to `optimuspnj.github.io`)
- The production base path is passed from the `configure-pages` action (`BASE_PATH`), so the same build works on both the default Pages URL and the custom domain.
- A copy of `index.html` is emitted as `404.html` so client-side routes work on direct navigation or refresh.

## Credits & Disclaimer

This project is intended for educational, non-commercial use. The converters are based on the free converter provided by the School of Computing, University of Colombo, Sri Lanka, and on the [Unicode to FMAbhaya converter](https://projects.malinthe.com/converter/). Helakuru is a brand name of Bhasha Lanka; this project only uses the familiar phonemic transliteration scheme for user convenience.
