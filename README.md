# Vignesh M N | Portfolio

This React portfolio introduces Vignesh’s work as an Associate Software Developer in Chennai. It covers Sage X3 ERP training, professional experience, eight engineering projects, education and six certifications. [Production site](https://vignesh-m-n-portfolio.vercel.app/)

![Desktop portfolio with the terminal and Midnight Indigo theme](docs/home.webp)

[Mobile layout](docs/mobile.webp) · [Light theme](docs/light.webp)

## Local development

Use Node.js 22.12+ or a newer supported LTS and npm. Vite 7 also accepts Node 20.19+ on the 20.x line. Run these commands in PowerShell from the folder containing `package.json`.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the URL Vite prints, usually http://localhost:5173/. In a second terminal, run the checks and serve the production bundle.

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

The preview usually runs on http://localhost:4173/. On macOS or Linux use `npm` in place of `npm.cmd`. No API keys or server-side application are needed. The form opens an editable Gmail draft or a mailto link. The visitor sends it from their email client.

## Structure and dependencies

React 19 uses JavaScript, Vite 7 and component CSS. Fontsource packages provide local Space Grotesk, Inter and IBM Plex Mono fonts. Lucide provides SVG icons. Oxlint checks the source.

```text
index.html             Theme initialization and app entry
vite.config.js         Build and static SEO tags from the profile
public/                Portrait, original assets, mark, résumé and certificates
src/
  main.jsx             React StrictMode and error boundary
  App.jsx              Page order
  index.css            Theme tokens, type, spacing and shared styles
  components/          Page sections, shared dialog, SVG artwork and CSS
  data/                Profile, projects, ERP, skills and certificates
  utils/email.js       Gmail compose URL generation
```

## Updating content

- **Employment and contact** — Edit `src/data/profile.js`. Leave `employmentStart` empty for “Current Position”. Once verified, enter the month and year. Review the introduction, focus and About narrative when changing roles. Restart Vite after editing metadata and rebuild before deployment.
- **Projects** — Add a unique record to `src/data/projects.js`. Use `featured: true` for selected work and `false` for the archive. Include the description, technical details, tags, categories and verified links. Add a personal contribution for featured projects. Supply `image` as a public path or add a matching diagram to `ProjectArt.jsx`. Leave missing links empty. Filters use the featured categories.
- **ERP** — In `src/data/erp.js`, move a confirmed topic out of the hidden list and add a record such as `{name: "Tables", status: "learning"}` to its group. Supported visible states are `learning`, `practised`, `handsOn` and `implemented`. Unrecognized and hidden states stay off the page.
- **Case studies** — Add a record to `caseStudies` with `title`, `requirement`, `problem`, `approach`, `implementation`, `technologies` (array), `result`, `learning`, optional `screenshot` path and `published`. Replace any matching draft title. Publish only verified, public-safe work with `published: true`. Future articles use the same flag with `title` and `href`. Source files and compiled bundles can be inspected. Keep confidential drafts, credentials, company code, customer data and internal screenshots out of the repository.
- **Skills** — Edit the grouped lists and icons in `src/data/skills.js`. Set `learning: true` for a group in progress.
- **Résumé** — Replace `public/resume.pdf` with a verified PDF. If its path changes, update `profile.resume`. Check both the preview and downloaded file.
- **Certificates** — Put the image in `public/certificates/` and add a record to `src/data/certificates.js` using a unique ID and a path starting with `/certificates/`. Supply accurate issuer, dates, summary, outcomes, skills and technologies.
- **Theme** — Update the dark and light custom properties in `src/index.css`. Dark is the default. The theme button saves the choice under `theme` in localStorage where available. Motion uses CSS and respects reduced motion.

## Release checks and Vercel

Check the mobile menu, section anchors, keyboard focus, filters, project dialogs, all certificate images, Escape, theme persistence and both résumé actions. Inspect draft links without sending mail. Check narrow phones through large desktops for overflow, including both themes.

For a connected Vercel project, push a development branch and review the generated preview. For a new project, import the GitHub repository, select Vite, use the folder containing `package.json` as the root, build with `npm run build` and serve `dist`. Keep `main` as the production branch. Review the pull request and preview before approving a production release. Update `profile.site` if the canonical production domain changes.
