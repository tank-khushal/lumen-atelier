---
title: Add a project
description: How content collections become the work index and case studies.
date: 2026-10-18
tags:
  - content
  - projects
---

Projects are Markdown files in `src/content/projects`. Each file needs a title, summary, year, role, client, services, accent, featured flag, and order.

The filename becomes the URL. `harbor-index.md` is served at `/work/harbor-index`.

Notes in `src/content/posts` work the same way and also feed the RSS feed at `/rss.xml`. Dates should be real calendar dates so the list sorts correctly.

Build the site with `npm run build` before you deploy. The live demo you submit to the theme catalogue must be this repository, deployed as-is, not a separate personal portfolio that only looks similar.
