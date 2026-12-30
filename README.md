# Vasundhara Devi Somarouthu — Portfolio

Personal portfolio built with React, Vite, React Router and Framer Motion.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm run build      # outputs to dist/
npm run preview    # serves the built site at http://localhost:4173
```

## Deploy

- **Vercel**: import the repo; framework preset "Vite". `vercel.json` already rewrites routes like `/projects/crickbid` to the app.
- **Netlify**: build command `npm run build`, publish directory `dist`. `public/_redirects` handles routes.

## Editing content

| What | Where |
| --- | --- |
| Name, email, phone, LinkedIn, **GitHub**, résumé | `src/data/profile.js` |
| CrickBid and all other projects, links, screenshots | `src/data/projects.js` |
| Skills, achievements, certifications, education | `src/data/resume.js` |
| Résumé PDF | `public/Vasundhara_Devi_Somarouthu_Resume.pdf` |
| Photo / screenshots | `public/images/`, `public/projects/` |

GitHub links are hidden until a URL is filled in (the URL on the résumé currently returns 404).
Set `profile.github` and each project's `links.github` and the buttons appear automatically.

## Structure

```
src/
  components/   Nav, Footer, Reveal, SectionHeader, ProjectCard, Gallery (lightbox), Diagram, Icons
  sections/     Hero, About, CrickBid, Projects, Skills, Achievements, Journey, Contact
  pages/        Home, ProjectDetail, NotFound
  data/         profile.js, projects.js, resume.js
  styles/       base.css (tokens, nav, footer), sections.css
```
