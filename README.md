# Asterlab website

Static website for `asterlab.ca`, rebuilt from the existing Google Sites content.

## Preview locally

```bash
python3 -m http.server 8000 -d .
```

Open <http://localhost:8000/>.

## Structure

- `index.html`, `about/`, `past-clients/`, `blog/` — the public pages.
- `assets/css/`, `assets/js/` — styles and the small mobile-nav script.
- `assets/fonts/` — self-hosted Cairo and Source Sans 3 files.
- `assets/images/` — optimized illustrations, client logos, and blog artwork.
- `_source/` — local-only scraper/build scripts and downloaded source assets.
  It is ignored by Git and is not published.

## Deployment

GitHub Pages, branch `main`, publishing from the repository root. The intended
custom domain is `www.asterlab.ca`; `asterlab.ca` keeps redirecting to `www` at
Squarespace. No nameserver, DNSSEC, or Proton Mail record is involved.

## Notes

- Plain static files; no build step is required to serve the site.
- No analytics or third-party tracking scripts.
- Fonts are self-hosted; there are no Google Fonts requests.
- The current pages are a content-complete baseline port. A redesign can replace
  the CSS and layout without changing the hosting setup.
