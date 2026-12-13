# AGENTS.md

## Project Purpose

This directory contains the Astro rebuild of Jincheng Liu's personal portfolio site for graduate school applications and internship-facing presentation.

## Structure

- `src/pages/`: route files. Keep existing public URLs stable, including `/`, `/about/`, `/projects/`, `/projects/[slug]/`, `/cv/`, `/gallery/`, `/blog/`, and `/contact/`.
- `src/components/`: reusable Astro components. Components should be presentational and small.
- `src/layouts/`: shared page shells and SEO wrappers.
- `src/data/`: typed content data for site copy, projects, CV, gallery, and blog metadata.
- `src/styles/`: global design system and page-level styles.
- `src/content/blog/`: Markdown blog posts.
- `public/`: static assets copied as-is, including images, gallery media, favicon, and robots.txt.
- `docs/`: project-specific documentation, including image requirements and maintenance notes.

## Implementation Rules

- Keep this Astro rebuild parallel to the existing Hexo site. Do not delete or overwrite the parent Hexo project.
- Do not change deployment, CI/CD, secrets, `.env`, or git history without explicit approval.
- Keep the site English-first with Chinese as a secondary toggle layer.
- Preserve the `noindex` private-link strategy unless the owner explicitly changes it.
- Prefer static Astro pages and CSS over client-heavy JavaScript.
- Use accessible semantic HTML, meaningful alt text, visible focus states, and responsive layouts.
- Avoid placeholder language in public-facing UI. If media is not ready, describe the intended exhibit professionally.

## Design Direction

- Visual concept: premium candidate dossier plus financial research brief.
- Tone: polished, credible, internationally legible, and evidence-dense.
- Primary narrative: AI x Finance x Auditing.
- Personal emphasis: communication, leadership, public presence, and interdisciplinary delivery.
- Typography: expressive editorial headings, precise sans-serif body text, and mono labels.

## Validation

- Install dependencies from this directory with `npm install`.
- Build with `npm run build`.
- Preview with `npm run dev` or `npm run preview`.
- Before handoff, check desktop and mobile views for home, projects, project detail, CV, about, gallery, blog, and contact.
