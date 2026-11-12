# Pedro Pacheco — Developer Portfolio

**Junior Full-Stack Developer · Multimedia Student at ISLA Gaia**

A bilingual, interactive portfolio built with **Next.js, React, TypeScript and GSAP** to showcase my software development experience, freelance work and academic projects.

[GitHub Profile](https://github.com/pedropacheco004) · [Email Me](mailto:a22411046@mail.islagaia.pt) · [Download CV](public/Pedro_Pacheco_CV.pdf)

## Live Demo

**Coming soon — the portfolio will be deployed on Vercel.**

<!-- After deployment, replace the line above with your actual public URL, for example: [Visit Portfolio](https://YOUR-REAL-URL.vercel.app). -->

## About This Portfolio

This portfolio is both a personal introduction and a demonstration of my approach to building web experiences: clear structure, responsive interfaces, attention to visual design and practical functionality.

It brings together full-stack platforms, client websites, mobile development and multimedia projects. Each project has its own case study covering the context, technologies, development approach and key features.

### Key Features

- **Portuguese / English interface** with a language switcher in the navigation bar.
- **Detailed project case studies**, with a dedicated page for each project.
- **Interactive project gallery** with filtering and real screenshots of CodeViso.
- **Animated interfaces** and transitions built with GSAP.
- **Interactive terminal** with commands in both supported languages.
- **Responsive layout** for desktop, tablet and mobile devices.
- **Downloadable CV** and direct contact links.
- **Privacy-conscious project presentations**, without exposing private client systems.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS, CSS3 |
| Animation | GSAP |
| UI & icons | Lucide React |
| Tooling | Node.js, npm, Git, GitHub |
| Hosting | Vercel (planned deployment) |

The projects presented in the portfolio also reflect my experience with **PHP, Laravel, Livewire, MySQL/MariaDB, JavaScript, Kotlin and Android development**, as well as knowledge of **Python, C# and C++**.

## Featured Projects

### 01 — SIGE DEALL · Enterprise Management System

**Category:** Professional · **Role:** Full-stack architecture and development

My most extensive software development project: a private enterprise platform designed to centralize real estate development management and operational workflows.

**Technologies:** Laravel 13, PHP 8.3+, Livewire 4, Blade, Tailwind CSS, Eloquent ORM, MySQL/MariaDB.

**Key areas:**

- Real estate project management and construction progress tracking.
- Tasks, planning, suppliers, budgets, procurement and payments.
- Document management, commercial processes and executive reporting.
- Authentication and role-based access control for different user profiles.
- Relational data modelling and modular application architecture.

> **Confidentiality:** SIGE DEALL is a private project. Its source code, internal interfaces, screenshots and business data are not published here. The portfolio uses a conceptual visual representation instead.

### 02 — CodeViso · Full-Stack Client Platform

**Category:** Personal / Professional · **Role:** UI design and full-stack development

A website and management platform developed to support my freelance activity. It combines a public-facing website with an administrative dashboard and a dedicated client area.

**Technologies:** PHP, MySQL/MariaDB, JavaScript, HTML, CSS and custom APIs.

**Key areas:**

- Responsive institutional website and project portfolio.
- Client records, messages and content management.
- Authentication, session handling and role-specific interfaces.
- Client portal with project progress, shared documents and useful links.
- Management of news, publications and project approvals.

The case study includes **10 real screenshots**, with third-party identifying information obscured.

![CodeViso homepage screenshot](public/images/codeviso/codeviso-01-home.webp)

### Other Projects

| Project | Focus | Link |
| --- | --- | --- |
| **Fredemundus Residence** | Real estate landing page and responsive web design | [Visit website](https://fredemundus.pt/) |
| **Anchor Partners** | Corporate website for insurance and credit services | [Visit website](https://anchorpartners.pt/) |
| **Bala Certeira** | Film-related website and multimedia presentation | [Visit website](https://curta-balacerteira.online/) |
| **Music App** | Android application in Kotlin with Room, playlists and background playback | [GitHub repository](https://github.com/pedropacheco004/Music-APP) |
| **SHIFT** | Web documentary and audiovisual storytelling | [Visit website](https://projetoshift.pt/) |

## Getting Started

### Prerequisites

- Node.js installed (Node.js 22 recommended).
- npm (included with Node.js).

### Run Locally

```bash
git clone https://github.com/pedropacheco004/portfolio-pedropacheco.git
cd portfolio-pedropacheco
npm ci
npm run dev
```

Open **http://localhost:3000** in your browser.

### Validate a Production Build

```bash
npm run typecheck
npm run build
npm run start
```

The production server also runs locally at **http://localhost:3000**.

## Internationalization

The portfolio supports **Portuguese (PT)** and **English (EN)**. Visitors can change the language from the navigation bar, including on mobile devices. The selected language is stored locally in the browser.

Translation and language-state files:

- `lib/ui-text.ts` — navigation, homepage, terminal and shared interface text.
- `lib/project-translations.ts` — English project descriptions and screenshot captions.
- `lib/projects.ts` — project data, original Portuguese content and links.
- `components/language-provider.tsx` — React language context and persistence.

**Note:** Text embedded in CodeViso screenshots remains in Portuguese, and the downloadable CV is provided in English.

## Project Structure

```text
app/                         Next.js pages, layouts and global styles
  projetos/[slug]/           Individual project case-study pages
components/                  Reusable UI, navigation, gallery and terminal
lib/                         Project data and bilingual content
public/
  images/codeviso/           Project screenshots
  Pedro_Pacheco_CV.pdf       Downloadable curriculum vitae
```

## Deployment

The portfolio is designed to be deployed on **Vercel**:

1. Push the repository to GitHub.
2. Import `portfolio-pedropacheco` into Vercel.
3. Select the **Next.js** framework preset and deploy.
4. Add the public URL to the **Live Demo** section above.

New commits to the connected deployment branch can trigger automatic deployments.

## Contact

**Pedro Pacheco**  
Junior Full-Stack Developer · Multimedia Student at ISLA Gaia

- **Email:** [a22411046@mail.islagaia.pt](mailto:a22411046@mail.islagaia.pt)
- **GitHub:** [github.com/pedropacheco004](https://github.com/pedropacheco004)
- **CV:** [Pedro Pacheco — Curriculum Vitae (PDF)](public/Pedro_Pacheco_CV.pdf)

---

*Built with Next.js, React, TypeScript and GSAP.*
