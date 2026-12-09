# Tahira Kalsoom — portfolio website

Read this first. It explains how the site works so any new chat can make changes right away.

## Who this is for

Tahira is a CAD designer, not a developer. When working with her:
- Use plain language and skip the jargon. Keep explanations short.
- Give one step at a time and wait for her to confirm before moving on.
- When she has to click something or make an account, say exactly what to click.

## What the site is

- A plain static website: HTML, CSS and a little JavaScript. There's no build step, no framework and no database.
- Code is stored in Tahira's GitHub account and hosted free with **GitHub Pages**.
- Any change pushed to the `main` branch goes live automatically within about 1–2 minutes.
- Domain: **tahirakalsoom.com**, registered at **Namecheap** (BasicDNS). Connected in Dec 2026: the `CNAME` file in
  this repo tells GitHub Pages to use the domain. Namecheap Advanced DNS has 4 A records for `@`
  (185.199.108.153 / .109.153 / .110.153 / .111.153) and a CNAME `www` → `tahirakalsoom.github.io`.
  Namecheap **email forwarding** (MX records `eforward*.registrar-servers.com` + an SPF TXT record) is in use:
  never delete those. Don't delete or rename the `CNAME` file. "Enforce HTTPS" is ticked in GitHub Settings → Pages.
- The site was moved off SITE123 in December 2026. The design is a faithful copy of the SITE123 version, which was built with SITE123's AI builder using Tailwind CSS.

## Files

```
index.html                 Homepage: hero, About, project cards (Work), Contact
resume.html                Resume page (with "download CV" button)
halovr.html                Case study: HaloVR headset
fish-pump.html             Case study: Fish Pump (reverse engineering)
ipad-wall-mount.html       Case study: iPad Wall Mount
material-research.html     Case study: PolyJet printing on swimwear (has a Chart.js bar chart)

images/<project>/          All photos and renders, one folder per project (plus images/about/)
files/                     Downloadable PDFs (CV, research paper)

assets/css/theme.css       Colours and fonts (CSS variables): change the look site-wide here
assets/css/components.css  Shared component styles (header, cards, labels…)
assets/css/main.css        Base styles
assets/css/layout.css      Section spacing, print styles
assets/css/custom.css      Put NEW styles here (loads last, overrides the rest). Holds label sizes + next-project styles
assets/css/pages/<page>.css  Pre-compiled Tailwind CSS, one per page (see warning below)
assets/js/app.js           Mobile menu
assets/js/site.js          Back-to-top button, image viewer (click any image in <main>), 3D click-to-load
assets/js/research-chart.js   Data for the adhesion chart on material-research.html
assets/js/resume.js        Print button on resume page
assets/vendor/             Font Awesome icons and Chart.js, stored locally (don't edit)
tools/responsive_images.py Makes phone-sized copies of images (name-800.jpg, name-1200.jpg) + srcset
favicon.svg                The "TK" browser-tab icon
.nojekyll                  Tells GitHub Pages to serve files as-is (keep it)
```

Fonts (Space Grotesk, Inter, JetBrains Mono) load from Google Fonts.
The two interactive 3D models are embedded from Tahira's **Sketchfab** account:
Fish Pump `77424cbad4b846bc9b1c37445e606a26`, iPad Wall Mount `f2d6947b7a574b93af5552683818d037`.

## Important: Tailwind classes

The pages use Tailwind utility classes (like `mt-6`, `text-[var(--text-muted)]`, `lg:grid-cols-2`).
Each `assets/css/pages/<page>.css` file **only contains the classes that page used when it was copied**.
There is no Tailwind build. So:

- **Reusing a class that already exists on the same page is safe.** You can check with
  `grep -F '.mt-6' assets/css/pages/index.css` (escape special characters such as `[`, `:` or `/`).
- **A brand-new class will NOT work.** Write a small named class in `assets/css/custom.css` instead,
  using the theme variables (`var(--accent-color)`, `var(--font-heading)`, etc.).
- Copying a block of HTML from one page to another can lose styling for the same reason. Check the classes.

## Common tasks

**Change text:** edit the HTML file directly. Each section starts with a comment saying what it is.

**Add or replace an image:** put the file in `images/<project>/` with a short lowercase-hyphenated name
(e.g. `final-prototype.jpg`). Keep photos under ~2000px wide and preferably under ~500 KB (JPG for photos,
PNG only when transparency is needed). Always write a meaningful `alt="…"` (the image viewer also uses the
`<figcaption>` if the image is inside a `<figure>`). Then run `python3 tools/responsive_images.py` to make the
phone-sized copies and update `srcset`. Never delete the `-800`/`-1200` files by hand; `src=` always points at
the full-size original. Add `data-no-zoom` to an image to keep it out of the image viewer.

**Add a new project:**
1. Copy the closest existing case study (e.g. `ipad-wall-mount.html`) to `new-project.html`, and copy its
   CSS: `assets/css/pages/ipad-wall-mount.css` → `assets/css/pages/new-project.css`. Update the
   stylesheet link in the new page's `<head>`.
2. Update the title, description, canonical URL and the `og:`/`twitter:` meta tags in `<head>`.
3. Add a card to the Work section in `index.html` (copy an existing `project-card`). The Work grid is a
   3-across grid on large screens. With 4 projects the last row has one card and plain white space beside it
   (Tahira removed the dashed placeholder slots: don't add outlines or placeholders back). A new card simply
   goes after the last one.
4. Add the project to the **Work dropdown** in the header (`<div class="nav-dropdown-menu">`) AND to the
   phone menu (`nav-project-link` items in `#navOverlay`) on **every** page. The header and footer are
   repeated in all six pages, so menu changes must be made in every page.

**Change colours or fonts:** edit `assets/css/theme.css`.

**Replace the CV:** overwrite `files/Tahira_Kalsoom_CV.pdf` (keep the same name).

**No phone number anywhere (Tahira's request, Dec 2026):** it was removed from the homepage and Resume contact
boxes (now 3 across: Email, LinkedIn, Location, class `contact-grid-3`), the Resume header line, and the CV PDF.
If she sends a new CV, check it doesn't contain her phone number before publishing it.

**Edit chart data:** `assets/js/research-chart.js`.

**3D models:** Sketchfab viewers are not embedded directly. Each is a `<div class="embed-3d" data-src="…/embed">`
with a still picture that fills the frame (object-fit: cover) and a small "View in 3D" button in the top-right
corner (Tahira wanted it subtle, not a big bar). `site.js` starts loading the Sketchfab viewer in the background,
hidden under the picture, once the reader scrolls within ~800px of it, and reveals it on click (with a "Loading
3D model…" message if it isn't ready). Loading only on click felt far too slow, so don't go back to that. Posters:
Fish Pump uses `cad-and-print-side-by-side.jpg` (a 1920x1080 picture made from the CAD render and the printed-housing
photo, side by side). Don't use `organic-housing-concept.jpg` there: it is a concept, not the real model. iPad uses `bracket.jpg`.

**Accessibility features to keep:** "Skip to content" link at the top of each `<body>`, `<main id="top" tabindex="-1">`,
`aria-current="page"` on the current project in the Work dropdown and phone menu (and `is-current` on "Work"), the phone menu
lists all four projects, the PolyJet chart has a matching data table under it (`<details class="chart-table">`),
and links to PDFs say the file size. Re-check with an accessibility checker (e.g. axe) after big changes.

**Research paper:** `files/material-research-paper.pdf` was compressed from 19 MB to 1.8 MB. The page shows a
cover image (`images/material-research/research-paper-cover.jpg`) linking to it, not an embedded PDF.

**Project order (Tahira's choice):** 01 HaloVR, 02 PolyJet, 03 Fish Pump, 04 iPad Wall Mount. Use this order in
the Work grid, the Work dropdown and the phone menu on every page.

**Next-project links:** each case study ends with a "Next project" link following the same order (HaloVR →
PolyJet → Fish Pump → iPad Wall Mount → HaloVR). If you add or reorder projects, update this chain.
Styles are in `custom.css`.

**Project names:** use the same names everywhere: HaloVR, Fish Pump, iPad Wall Mount, and
PolyJet Printing on Swimwear (short form "PolyJet Research" in the menus).

**Homepage hero (Dec 2026, centred version):** `<section class="hero-centered">` fills exactly one screen:
centred name on one line, the tagline, two buttons ("View my work" and "Download CV"), and three equal tiles
along the bottom (`.hero-tile`): each pairs a core skill with a project image and links to that case study.
Each tile's image background/fit is set inline (`--tile-bg`, `--tile-fit`, `--tile-pad`) so the photo's
own background blends into the tile. Styles are under "Homepage hero" in `custom.css` (no Tailwind classes).
Tahira rejected an earlier "statement" version (giant stepped name, graph-paper grid, dimension line) as too
gimmicky and lopsided. Keep the homepage calm, symmetrical and image-led.

**Header (Dec 2026):** one row only, no numbers in front of Work / About / Resume / Contact. "Work" has a dropdown listing the projects (opens on hover or keyboard
focus, Escape closes it; styles in `custom.css`, Escape logic in `site.js`). The old row of project links under
the header and the vertical "Portfolio — Rev. 2026" edge label were removed at Tahira's request. The subtitle
under her name is just "CAD Designer" (her location is in the Contact section). Hero top spacing on large
screens is set by `.hero-top` in `custom.css`. On the homepage, Work / About / Contact turn blue while
that section is in the middle of the screen (scroll highlighting in `site.js`). The About, Work and Contact
sections have `screen-section` (each fills at least one screen), and `site.js` sets `--header-h` to the real
header height so menu clicks line each section up exactly under the header with no stray divider line.
The About section (Dec 2026 rewrite) is photo + headline "I like designing parts that are lighter, printable and made to fit."
(Tahira is junior and doesn't want to sound cocky: avoid absolutes like "every" and guarantee-style claims)
+ three short paragraphs, no boxes. Tahira doesn't want her name repeated as the heading, and doesn't want her
bachelor's degree or hospital internships mentioned there. It is tuned to fit on one screen even in short laptop windows (photo capped to screen height,
tighter text below 900px tall): see "Fit each homepage section on one screen" in `custom.css`. If About text
gets longer, re-test at about 1280x640. The footer only shows
"© 2026 Tahira Kalsoom" (the "Rev. 2026 — All rights reserved" text was removed at her request).
Tahira doesn't like the small "01/02/03" numbers inside boxes: they were removed from the project cards,
Core skills boxes and contact boxes. The square brackets around section labels ("[ About ]") are the same colour
as the label text, not blue (her request). Don't add them back to boxes or the top menu (numbers remain only inside the Work dropdown and phone menu).

## Cache-busting (important)

Every page links its CSS and JS with a version number, e.g. `assets/css/custom.css?v=20261208-1`.
Browsers and GitHub's servers keep old copies of these files for a while, so **whenever you change any CSS or
JS file, bump the version on every page** (use today's date plus a counter), for example:
`sed -i -E 's/\?v=[0-9-]+"/?v=20270115-1"/g' *.html`

## Links between pages

Project pages link back to homepage sections with `./#work`, `./#about`, `./#contact`. The logo links to `./`.
Links to other pages are relative (`halovr.html`), so the site works both on tahirakalsoom.com and on the
`github.io` preview address.

## Previewing and publishing

- Quick preview: open the files in a browser, or run `python3 -m http.server` in this folder and
  visit http://localhost:8000.
- Publish: commit and push to `main`, or upload the changed files on github.com.
  GitHub Pages rebuilds automatically. Check the **Actions** tab on GitHub if a change doesn't appear.

## Ideas for later (not done yet)

- Share the header/footer between pages so menu edits happen in one place.
- Move to a proper Tailwind build so any class works.
- Bigger content improvements suggested in Dec 2026 (need input from Tahira): add engineering numbers to
  case studies (mass, % material saved, loads, safety factors, tolerances, scan accuracy), full-size
  drawing PDFs with GD&T, a design-for-manufacturing project, a stronger resume summary, a source for the
  "33 grams = 11 minutes" claim on HaloVR, and softening "nobody had printed on swimwear".
