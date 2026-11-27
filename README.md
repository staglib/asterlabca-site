# Asterlab website

Static SaaS + consulting marketing site for `asterlab.ca`, presenting three
products — Brickline (property operations), Ledgerline (corporate bookkeeping),
and Hearth (family budget) — plus an Asterlab Consulting page.

**Live preview:** <https://staglib.github.io/asterlabca-site/>

## Preview locally

```bash
python3 -m http.server 8000 -d .
```

Open <http://localhost:8000/>.

## Structure

- `index.html` — product-first home page.
- `products/` — products index and the three product pages.
- `consulting/`, `about/`, `blog/`, `contact/` — supporting pages.
- `assets/css/`, `assets/js/` — styles, the mobile nav, and the contact flow.
- `assets/fonts/` — self-hosted Cairo and Source Sans 3 files.
- `assets/images/products/` — product screenshots.
- `_source/` — local-only scraper/build scripts, mockups, and source assets.
  It is ignored by Git and is never published.

## Contact form

The form submits silently to Web3Forms (`https://api.web3forms.com/submit`)
using a public access key tied to the corp mailbox. The key is public and is
not the email address. The recipient address itself is assembled at runtime in
`assets/js/site.js` from character codes; it does not appear in the HTML. A
visitor can reveal it with the "Show email address" button, which is also the
fallback when a submission fails. There is no per-submission activation.

Do not send real test submissions from this workspace; test the success and
error states with a mocked `fetch`. The Web3Forms endpoint has been verified
with one connectivity test.

## Deployment

GitHub Pages, branch `main`, publishing from the repository root. The intended
custom domain is `www.asterlab.ca`; `asterlab.ca` keeps redirecting to `www` at
Squarespace. No nameserver, DNSSEC, or Proton Mail record is involved.

## Notes

- Plain static files; no build step is required to serve the site.
- No analytics or third-party tracking scripts.
- Fonts are self-hosted; there are no Google Fonts requests.
- Product demos and consulting conversations start through the contact form.
