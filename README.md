<div align="center">

<img src="public/og-image.jpg" alt="Rahaf Fallatah, front-end developer, with her lilac butterfly" width="100%" />

<br />

```bash
~ $ npx create-portfolio@v2 rahaf   ✓ ready
```

# 🦋 Rahaf Fallatah · Portfolio v2

**A front-end developer's portfolio that doesn't just _say_ it's interactive: it proves it, section by section.**

<p dir="rtl">بورتفوليو رهف فلاته، النسخة الثانية: كل قسم فيه شيء تجرّبه بنفسك، بالعربية والإنجليزية، ليلاً ونهاراً.</p>

<!-- 🔗 Live site: put the link between the quotes of href="" -->
<a href="https://rahaffallatah.com"><img src="https://img.shields.io/badge/🦋_Open_the_live_site-B58CFF?style=for-the-badge" alt="Open the live site" height="38" /></a>


![React](https://img.shields.io/badge/React_19-149ECA?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![i18next](https://img.shields.io/badge/عربي_·_English-26A69A?style=for-the-badge&logo=i18next&logoColor=white)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-1572B6?style=for-the-badge&logo=cssmodules&logoColor=white)

</div>

---

## ✨ Take the tour

Every section is a small working demo of how I build, not a list of claims.

| #  | Section          | What you can do there |
| -- | ---------------- | --------------------- |
| 01 | **Hero**         | Watch `npx create-portfolio@v2` boot, wave back at my memoji, and type real commands in the mini terminal (`help`, `theme`, `sudo hire rahaf`…). |
| 02 | **About**        | Hover the highlighted words in my story and their cards come alive: spacing, responsive screens, a live slider, a contribution grid. |
| 03 | **Journey**      | A treasure map drawn as you scroll, with a compass that walks you from university to my first job. |
| 04 | **Skills**       | Press **“Send a request”** and follow it through the whole stack: button → React → API → database → back → `git push`, all logged in a live console. |
| 05 | **Projects**     | Dark stages that pile up as you scroll, each with the product playing inside a tilted browser. Open a project for its full story. |
| 06 | **Certificates** | Real-looking certificates on a rail of stations; on phones, a deck you swipe. Click one to see the real scan. |
| 07 | **Contact**      | Press **Launch** 🚀, watch the build log, then have a short chat with me instead of filling a cold form. |

### Little things that matter

- 🌗 **Day & night.** A switch with a moon, craters and stars by night, a sun rising behind clouds by day. The new colors spread in a circle from the switch.
- 🔤 **Arabic & English, properly.** Full RTL/LTR, Arabic digits, and a soft fade when the language changes.
- 🦋 **One butterfly.** Drawn in SVG, it follows the theme, sits next to my name, and is also the favicon and the loading screen.
- 🧘 **Calm by design.** One thing moves at a time, and every animation turns off for visitors who ask their system for less motion.
- ⚡ **Fast.** The project page loads only when opened, videos play only on screen, and images are compressed WebP.
- ♿ **Accessible.** Native `<dialog>` modals, real buttons and tabs, keyboard support, and screen-reader labels.

---

## 🧰 Built with

| Layer      | Tools |
| ---------- | ----- |
| UI         | React 19 · TypeScript (strict) · CSS Modules · design tokens |
| Routing    | React Router 7, with the story page lazy-loaded |
| Languages  | i18next with typed keys: a missing translation fails the build |
| Icons      | lucide-react · react-icons |
| Fonts      | IBM Plex Sans Arabic · JetBrains Mono, served from the project |
| Contact    | EmailJS REST API, plus a honeypot field for bots |
| Tooling    | Vite 8 · ESLint |

---

## 🚀 Run it locally

```bash
git clone https://github.com/rahaf-af/my_portfolio.git
cd my_portfolio
npm install
npm run dev        # http://localhost:5173
```

**Contact form keys.** Copy `.env.example` to `.env.local` and fill in your EmailJS keys. The file is git-ignored, so it never leaves your machine.

```bash
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

```bash
npm run build      # type-check + production build
npm run preview    # serve the build locally
```

---

## 🗂️ How it's organized

Feature-based: each section owns its components, data, hooks and styles, and the shared pieces live in one place.

```text
src/
├── app/                 # router, providers, header, footer, navigation
├── pages/               # HomePage · ProjectPage (/projects/:id) · NotFoundPage
├── features/
│   ├── hero/            # terminal, memoji, resume modal
│   ├── about/           # statement, story, living trait cards
│   ├── journey/         # scroll-drawn map + compass
│   ├── skills/          # live stack board + console
│   ├── projects/        # stacked stages + project story
│   ├── certificates/    # rail of certificates / swipeable deck
│   └── contact/         # launch pad, build log, chat
├── shared/
│   ├── components/      # Button, Modal, Section, Reveal, Butterfly…
│   ├── hooks/           # useInView, useScrollFrame, useReducedMotion…
│   ├── i18n/            # one JSON file per section, ar + en
│   ├── styles/          # tokens.css (colors, spacing), global.css
│   └── theme/           # light / dark, with view transitions
└── assets/images/       # memoji, project screenshots, certificates
```

### ➕ Adding things later

No component changes needed:

- **A project** → add one object in `src/features/projects/data/projects.ts` (accent color, media, links) and its texts in `locales/*/projects.json`. Empty links hide their buttons.
- **A certificate** → add it to `src/features/certificates/data/certificates.ts` and `locales/*/certificates.json`. The count in the Journey section updates itself.
- **A language string** → edit the matching JSON in `src/shared/i18n/locales/`.

---

## 🕰️ Versions

| Version | Where | What it was |
| ------- | ----- | ----------- |
| **v1**  | [`v1` branch](https://github.com/rahaf-af/my_portfolio/tree/v1) | The first portfolio: React + Ant Design. |
| **v2**  | this branch | A rebuild from scratch: no UI library, every interaction hand-made. |

---

<div align="center">

**Have an idea waiting to be built?** Open the site, press 🚀, and let's talk.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-rahaffalatah-0A66C2?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIwLjQ1IDIwLjQ1aC0zLjU1di01LjU3YzAtMS4zMy0uMDMtMy4wNC0xLjg1LTMuMDQtMS44NSAwLTIuMTQgMS40NS0yLjE0IDIuOTR2NS42N0g5LjM1VjloMy40MXYxLjU2aC4wNWMuNDgtLjkgMS42NC0xLjg1IDMuMzctMS44NSAzLjYgMCA0LjI3IDIuMzcgNC4yNyA1LjQ2djYuMjh6TTUuMzQgNy40M2EyLjA2IDIuMDYgMCAxIDEgMC00LjEyIDIuMDYgMi4wNiAwIDAgMSAwIDQuMTJ6TTcuMTIgMjAuNDVIMy41NlY5aDMuNTZ2MTEuNDV6TTIyLjIyIDBIMS43N0MuNzkgMCAwIC43NyAwIDEuNzN2MjAuNTRDMCAyMy4yMy43OSAyNCAxLjc3IDI0aDIwLjQ1Yy45OCAwIDEuNzgtLjc3IDEuNzgtMS43M1YxLjczQzI0IC43NyAyMy4yIDAgMjIuMjIgMHoiLz48L3N2Zz4=)](https://linkedin.com/in/rahaffalatah)
[![Email](https://img.shields.io/badge/Email-rahaf77553@gmail.com-B58CFF?style=flat-square&logo=gmail&logoColor=white)](mailto:rahaf77553@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-rahaf--af-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/rahaf-af)

<sub>Designed and built by hand · <code>exit 0</code></sub>

</div>
