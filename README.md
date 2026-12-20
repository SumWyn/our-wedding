# Wedding website starter

A simple, responsive wedding website built with HTML, CSS and vanilla JavaScript. It is designed for free hosting on GitHub Pages.

## Files

- `index.html` — homepage
- `styles.css` — visual design and responsive layout
- `script.js` — mobile navigation interactions
- `assets/` — add your own photographs here

## Personalise before publishing

Search the project for the example names, date, venue, times, RSVP deadline and email address, then replace them with your details.

Add these photographs to `assets/` (keep the filenames exact, or update the HTML/CSS paths):
- `couple-hero.jpg` — wide hero photograph
- `story-1.jpg`, `story-2.jpg`, `story-3.jpg` — relationship photographs
- `venue.jpg` — venue photograph

For good performance, resize and compress photos before uploading. A hero image around 2000px wide and story images around 1200px tall are usually plenty. Use JPG or WebP.

The Google Fonts connection is optional. If you prefer no third-party requests, remove the Google Fonts `<link>` elements from `index.html`; the page will use its local fallback fonts.

## Publish on GitHub Pages

1. Create or sign in to a GitHub account.
2. Create a new **public** repository, for example `our-wedding`.
3. Upload the contents of this folder to the repository's root (so `index.html` is at the top level).
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. GitHub will publish the site at `https://YOUR-USERNAME.github.io/our-wedding/`.

GitHub Pages free hosting uses a public repository. Never put guest responses, passwords, private keys, or other confidential information in this repository.

## Custom domain

A custom domain is optional and normally has an annual registration cost. Buy one from a domain registrar, then add it under **Settings → Pages → Custom domain** and configure the DNS records the registrar/GitHub provide. Do this after the site works on its GitHub Pages address.

## Next build stage

The RSVP link currently points to `rsvp.html`, which we will add in the next stage. The custom RSVP form will submit to a Google Apps Script endpoint and write to a private Google Sheet. Do not put the private spreadsheet or script secrets in this public repository.
