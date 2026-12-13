# Jincheng Liu · Portfolio review

This directory is the Astro source for a local review branch. The GitHub Pages files one level up still represent the original Hexo deployment. Serving the repository root will show that site. There are no release commands, CI changes or changes to the original pages in this revision.

## Local review

Run these commands in this directory with a current Node.js LTS release.

```sh
npm ci
npm test
npm run preview -- --host 127.0.0.1
```

Use `npm run dev` while editing. For a server-free review, run `npm run offline` and open `offline/index.html` or `offline/compare.html`. The comparison page loads the actual pages in separate 1440 × 1000 and 390 × 844 frames, scaled to fit. Links inside each frame operate independently. The selector resets both views.

Both `dist/` and `offline/` are disposable generated output directories. Only `dist/` is designed for an HTTPS origin. The offline build rewrites local paths, without changing canonical metadata. Neither output is tracked.

## Content and design

- `src/data/projects.ts` contains case studies. The first three illustrated entries appear on the home page. Keep existing slugs stable.
- `src/data/profile.ts` holds experience, research, awards and practice notes. `src/data/site.ts` holds labels, sources, contact channels and the gallery.
- `src/content/blog/{en,zh}/` holds paired Markdown files. Use the same slug in each locale. The schema requires title, date and excerpt.
- `src/pages/[...path].astro` generates both language trees. The language switch links to the equivalent page. `[...legacy].astro` maps the old Hexo archive URLs to the relevant article or index.
- `src/layouts/Shell.astro` and `src/styles/global.css` define navigation, metadata, typography, reduced motion and print styles. The noindex directives and crawler exclusions are intentional. They do not restrict who can read a public URL.
- The landscape and three abstract covers are original generated illustrations, not product screenshots. The home and about pages share the original campus photograph via `campusPhoto` in `src/data/site.ts`. The landscape appears on the contact page. Gallery photos come from the original portfolio. Images are local WebP files. The audit exercise uses fictional figures.
- The online CV omits private contact details and source documents. Only publish information cleared for the public repository. Avoid putting confidential information in comments or in an unlinked file.

## Checks

`npm test` builds the production and offline trees, then checks both against the historical paths in commit `56fea56`. It validates page pairs, titles, metadata, internal targets, image alt attributes, local script syntax, redirect targets and the comparison controls. This check needs the original Git history.

Optional structural and simulated interaction tests can run with `node tests/dom.cjs` when jsdom 20 and axe-core 4 are available locally. They cover menu state, Escape, focus, gallery navigation, print dispatch and the fictional example. Native dialogs and matchMedia are simulated. No layout or contrast claim follows from those checks.

After `npm test`, run `node tests/browser.mjs` and open `.astro/browser-review/check.html` in a browser. The runner uses an instrumented copy of the offline site at five viewport widths to check overflow, image decoding, responsive navigation, gallery navigation and disclosures. It leaves both builds untouched. Keep the tab open until the count finishes. Test focus with a real click and Escape in the mobile frame of `offline/compare.html`, since browsers may suppress focus in background frames.

For the CV, use Print or save PDF and inspect A4 portrait at 100% in both languages. Before release, check zoom, physical phones and additional browser engines. An approved deployment would need to serve the build output instead of the old static root. The review branch alone deliberately does not switch the live site.
