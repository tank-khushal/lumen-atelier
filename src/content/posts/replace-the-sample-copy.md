---
title: Replace the sample copy
description: Where the placeholder studio name, email, and navigation live.
date: 2026-11-02
tags:
  - theme
  - setup
---

Everything a visitor reads first is collected in `src/config/site.ts`. Change the studio name, description, location, and navigation there.

The email must stay on `example.com` until you are ready to publish your own site. Social links in this starter point at the root of each network, with no username, which is what the Astro theme catalogue expects from a generic template.

After you edit the config, run the dev server and click through Home, Work, Notes, and Contact. The header marks the current section, and the theme button stores light or dark in the browser.
