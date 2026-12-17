# Lumen Atelier

A portfolio starter for independent designers and developers. It ships with a home page, project case studies, a short notes journal, a contact page, light and dark themes, a sitemap, and an RSS feed.

The copy, clients, and studio name are fictional. This repository is the theme. Deploy it unchanged as the public demo, then customize the content when you use it for a real site.

Built with [Astro](https://astro.build) 7.

## Pages

| Route | Source |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/work` | `src/pages/work/index.astro` |
| `/work/[slug]` | `src/pages/work/[slug].astro` |
| `/about` | `src/pages/about.astro` |
| `/blog` | `src/pages/blog/index.astro` |
| `/blog/[slug]` | `src/pages/blog/[slug].astro` |
| `/contact` | `src/pages/contact.astro` |
| `/rss.xml` | `src/pages/rss.xml.ts` |

## Project structure

```text
src/config/site.ts          Site name, description, navigation, social links
src/content.config.ts       Schemas for projects and notes
src/content/projects/       One Markdown file per case study
src/content/posts/          One Markdown file per note
src/layouts/Base.astro      Document shell, meta tags, fonts
src/components/             Header and footer
src/styles/global.css       Colors, type, and layout
public/                     Favicon and robots.txt
```

## Get started

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal.

```bash
npm run build
npm run preview
```

`npm run build` writes a static site to `dist/`.

## Customize

1. Edit `src/config/site.ts`. Set `url` to your deployed origin and set the same value as `site` in `astro.config.mjs`. Update `public/robots.txt` so the sitemap URL matches.
2. Replace the Markdown in `src/content/projects` and `src/content/posts`. The filename is the URL slug.
3. Set `featured: true` to show a project on the home page. `order` controls the archive sequence. `accent` is any CSS background.
4. Rewrite `src/pages/about.astro` when you are publishing your own studio. Until then, keep the sample studio copy.
5. The contact form does not send email. Point it at your own form endpoint and remove the demo script in `src/pages/contact.astro`.
6. Social links in the starter use the root of each site (`https://github.com`) and the email uses `hello@example.com`. Put a real profile or inbox only on your own published site, not in the catalogue demo.

## Catalogue demo

Reviewers compare the live demo with this repository. Deploy this project as-is (Netlify, Cloudflare Pages, or any static host). Use that deployment URL as the demo link. Do not submit a personal portfolio that only resembles this theme.

Suggested listing text, typed in the portal editor rather than pasted as Markdown:

Lumen Atelier is an Astro 7 portfolio theme with a home page, case studies, notes, RSS, sitemap, and a light and dark theme. Sample content is generic so you can replace the studio name, projects, and writing. The contact form is a placeholder you connect to your own service.

## License

MIT
