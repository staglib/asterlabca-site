# Asterlab website

Static SaaS marketing site for `asterlab.ca`, presenting three products:
Brickline (property operations), Ledgerline (corporate bookkeeping), and
Hearth (family budget).

**Live preview:** <https://staglib.github.io/asterlabca-site/>

## Preview locally

```bash
python3 -m http.server 8000 -d .
```

Open <http://localhost:8000/>.

## Structure

- `index.html` — product-first home page.
- `products/` — products index and the three product pages.
- `about/`, `past-clients/`, `blog/`, `contact/` — supporting pages.
- `assets/css/`, `assets/js/` — styles, the mobile nav, and the contact flow.
- `assets/fonts/` — self-hosted Cairo and Source Sans 3 files.
- `assets/images/products/` — sanitized product screenshots built from
  invented demo data.
- `_source/` — local-only scraper/build scripts, mockups, and source assets.
  It is ignored by Git and is never published.

## Product screenshots

The real product screenshots from the internal apps contain live financial and
property data. They are **not** used on this site. The published screenshots are
mockups built with invented names and amounts. Each screenshot and caption says
so. Do not add real account data to `assets/images/products/`.

## Contact form

The form submits silently with `fetch` to Formsubmit
(`https://formsubmit.co/ajax/…`), a free form relay — no account and no server
of our own. The recipient address is assembled at runtime in
`assets/js/site.js` from character codes; it does not appear in the HTML. A
visitor can reveal it with the "Show email address" button, which is also the
fallback when a submission fails.

**One-time activation:** Formsubmit sends a confirmation email to the recipient
address on the *first real submission*. The owner must click the activation
link in that email before later submissions are delivered. Until activation,
the first submission may fail — the form's error state points at the email
reveal fallback.

Do not send real test submissions from this workspace; test the success and
error states with a mocked `fetch`.

## Deployment

GitHub Pages, branch `main`, publishing from the repository root. The intended
custom domain is `www.asterlab.ca`; `asterlab.ca` keeps redirecting to `www` at
Squarespace. No nameserver, DNSSEC, or Proton Mail record is involved.

## Notes

- Plain static files; no build step is required to serve the site.
- No analytics or third-party tracking scripts.
- Fonts are self-hosted; there are no Google Fonts requests.
- The product pages are a marketing presentation of internal tools, not a
  self-serve SaaS checkout. Demos are arranged through the contact form.
