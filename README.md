# Vignesh M N — Portfolio (React)

Rebuilt from the original vanilla HTML/CSS/JS site into a React (Vite, JavaScript)
application with a redesigned "terminal / compiler" theme.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/` — deploy that folder to Netlify, Vercel, GitHub Pages, etc.

## What changed from the original site

- **Framework**: rewritten from vanilla JS into React (JSX components, Vite build).
- **Theme**: replaced the dark cyan/purple "AI SaaS" look with a terminal/compiler
  aesthetic — typed-REPL hero, shell-prompt section labels, amber/teal accent colors,
  Space Grotesk + IBM Plex Sans + IBM Plex Mono typography.
- **Corrected facts**: CGPA fixed to 9.02 (was showing 9.08); removed "final-year"
  language since all 8 semesters are complete; removed an unconfirmed "C#" skill entry.
- **Added projects**: Nexora and SentinelEye AI, which existed in the resume/LinkedIn
  work but were missing from the original portfolio site.
- **Experience section**: now includes the Ollama/local-LLM chatbot detail for
  FormGen PRO.
- **Contact form**: rebuilt to use a `mailto:` submit — no external API key required.

## Latest round of updates (this round)

- **Accent color reworked** — the orange/amber accent has been replaced site-wide
  with a more professional indigo-blue tone. This was a single CSS variable change
  in `src/index.css` (`--amber`, `--amber-soft`, `--amber-line`), so every button,
  tag, heading accent, and icon that used it updated automatically. The teal
  accent is unchanged.
- **MedFlow AI removed** — from the portfolio and from the project list entirely
  (the naming conflict with "MedTow AI" was never resolved, so it's no longer
  carried forward).
- **Real GitHub repo links fixed** — Nexora and SentinelEye AI now link to their
  actual repos instead of the GitHub profile placeholder:
  `github.com/codeby-vicky/Nexora` and `github.com/codeby-vicky/sentineleye-AI`.
- **Resume button added to Hero** — "View Resume" opens `/resume.pdf` in a new tab,
  plus a download icon button. The uploaded resume (`vignesh_sde-ai.pdf`) is now
  bundled at `public/resume.pdf` — swap that file whenever the resume is updated.
- **Profile photo replaced** — the new professional portrait is now used in the
  About section (`public/profile.jpg`).
- **Contact reliability fix** — the contact form now opens Gmail's web compose
  window directly (works even without a configured default mail app), with a
  plain `mailto:` link kept as a fallback. Added a "Copy email" button next to
  the email address too.
- **Certificates section rebuilt** — cards are now clickable: each opens a modal
  showing the actual certificate image, an overview, skills acquired, key
  learning outcomes, and technologies covered. All 6 completed certifications
  are included with their real certificate images in `public/certificates/`:
  AI Literacy (IBM SkillsBuild), Critical Thinking in the AI Era (HP LIFE),
  AI for Entrepreneurship (Skill India/Intel), Full Stack Development Internship
  (Approtech), Web Development (EdiGlobe), and Mastering Generative AI (Udemy).

## Previous round

- About Me rewritten in first person; "(Learning)" labels removed from React.js;
  projects split into Professional/Personal groups with a Live Demo button slot;
  logo renamed to `vignesh.portfolio`.

## Known open items (need your confirmation)

1. **"MedFlow AI" vs "MedTow AI"** — kept the original site's name ("MedFlow AI");
   a LinkedIn screenshot earlier referred to it as "MedTow AI." Confirm which is correct.
2. **GitHub links for Nexora and SentinelEye AI** — no confirmed repo URLs were
   available, so both currently link to the GitHub profile instead of a specific repo.
   Update `src/data/projects.js` with the real repo URLs once available.
3. **Live demo URLs** — needed for Nexora, HeisenParser, and FormGen PRO to make the
   new Live Demo button appear.
4. **In-progress certifications** — name any you're currently pursuing and I'll add
   them as distinct cards.

## Project structure

```
src/
  App.jsx              — composes all sections
  index.css            — design tokens + global styles
  data/
    projects.js         — all project content (category + live fields)
    skills.js           — skills + tools content
    certificates.js      — certifications content
  components/
    Navbar, Hero, About, Skills, Projects, ProjectCard,
    Experience, Education, Certificates, Contact, Footer, BackToTop
    (each with a co-located .css file)
```
