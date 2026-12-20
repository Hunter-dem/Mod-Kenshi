# Cal Gabriel v4 — official mod website

A dark, cinematic landing page for **Cal Gabriel v4**, a fan-made expansion for **Kenshi 1.0.68**. Built with hand-written HTML, CSS and JavaScript: no framework, no build step, no external CDN and no runtime dependencies.

The repository is in English. The website ships with a full **English / Russian** language switch; English is the default.

**Live site:** [kenshimods.vercel.app](https://kenshimods.vercel.app/) — English by default, Russian via the RU switch or [/?lang=ru](https://kenshimods.vercel.app/?lang=ru).

![Cal Gabriel v4 website — desktop hero](docs/screenshot-desktop.jpg)

Mobile view: [docs/screenshot-mobile.jpg](docs/screenshot-mobile.jpg).

## What is on the page

- Atmospheric hero with the chosen Road Guard artwork, animated embers and a direct download button.
- Official 1600×900 wide cover inside a framed preview with subtle 3D tilt and a full-size modal.
- Six bento cards covering the Hub, balance changes, the Revival faction, Russian dialogue, new shops and fixed patrols.
- Verification block with real mod stats and `VERIFY OK` status.
- Download section with file size, SHA-256 confirmation and three-step installation notes.
- Bilingual interface: instant EN/RU switch, localized page title, meta description, image alts and ARIA labels. Preference is stored in `localStorage`; `?lang=ru` and `?lang=en` also work for sharing.
- Responsive layout for desktop, tablet and mobile, reduced-motion support, keyboard-accessible menu and dialog, and a usable no-JavaScript fallback.

## Project structure

```text
Mod-Kenshi/
├── index.html                 # English markup, SEO metadata, semantic page structure
├── css/
│   └── style.css              # Design tokens, layout, components, responsive rules
├── js/
│   ├── i18n.js                # Russian dictionary and EN/RU language controller
│   └── main.js                # Menu, scroll reveals, embers, preview tilt and modal
├── assets/
│   ├── downloads/
│   │   └── cal-gabriel-v4.mod # Downloadable mod, 60 292 bytes
│   ├── fonts/
│   │   ├── GolosText-Variable.ttf
│   │   ├── GolosText-OFL.txt
│   │   ├── Oswald-Variable.ttf
│   │   └── Oswald-OFL.txt
│   └── img/
│       ├── emblem.webp
│       ├── mark-64.png
│       ├── mark-180.png
│       ├── preview-1600x900.jpg
│       └── preview-1600x900.webp
├── docs/
│   ├── screenshot-desktop.jpg
│   └── screenshot-mobile.jpg
├── vercel.json                # Cache headers for static assets
├── .gitignore
└── README.md
```

Fonts Oswald and Golos Text are distributed under the SIL Open Font License; license texts are stored next to the font files.

## Run locally

From this directory:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/`. Any static server works, for example `npx serve .`.

Useful checks:

- English: `http://127.0.0.1:4173/`
- Russian: `http://127.0.0.1:4173/?lang=ru`
- The EN / RU switch lives in the header on desktop and inside the mobile menu.

## The mod file

The download button serves [`assets/downloads/cal-gabriel-v4.mod`](assets/downloads/cal-gabriel-v4.mod) as `Cal Gabriel.mod`.

| Property | Value |
|---|---|
| Mod version | 4 |
| Game | Kenshi 1.0.68 |
| File size | 60 292 bytes |
| SHA-256 | `DA06567743C579BD461BE5A9A5E04992C4D12FE91AD28024FE63BA089B69C431` |

The file is byte-identical to the installed working version. The cover artwork is Russian-language original art for the mod; the surrounding site interface switches fully between English and Russian.

## Deploy on Vercel from GitHub

1. Push this folder to your GitHub repository.
2. In Vercel choose **Add New → Project** and import the repository.
3. **Framework Preset:** Other. **Build Command:** leave empty. **Output Directory:** `.` (the repository root).
4. Deploy. `vercel.json` already adds long-lived cache headers for fonts, images and the download.

CLI alternative:

```powershell
npx vercel
npx vercel --prod
```

Production social metadata (`og:url`, `og:image`, `twitter:image`, canonical) already points to `https://kenshimods.vercel.app/`.

## GitHub Pages

The site is plain static files with relative paths, so it also works from a GitHub Pages project subdirectory: **Settings → Pages → Deploy from a branch → main → / (root)**. `vercel.json` is ignored by GitHub Pages.

## Updating the mod

Replace `assets/downloads/cal-gabriel-v4.mod`, update the size/hash copy in `index.html` and `js/i18n.js`, then commit and push. Vercel redeploys automatically after each push to the production branch.
