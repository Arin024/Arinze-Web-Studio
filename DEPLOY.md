# Arinze Web Studio — Deploy Guide

## 1. Push to GitHub
```
cd arinze-web-studio
git init
git add .
git commit -m "Launch Arinze Web Studio site"
git branch -M main
git remote add origin https://github.com/Arin024/arinze-web-studio.git
git push -u origin main
```

## 2. Deploy on Netlify
1. netlify.com → **Add new site → Import an existing project → GitHub** → pick the repo.
2. Build settings: leave **build command blank** and **publish directory = `.`** (already set in `netlify.toml`). No build step needed — it's plain HTML/CSS/JS.
3. Deploy. Netlify auto-detects the `<form name="contact" data-netlify="true">` on `contact.html` on the *first* deploy and turns on Netlify Forms — submissions + email notifications appear under **Site → Forms**. Set up the notification email under Forms → Settings.
4. Once live, go to **Site settings → Change site name** to get a nicer subdomain (e.g. `arinzewebstudio.netlify.app`) or attach your own domain.

## 3. After you have a real domain
Two placeholder values need a find‑and‑replace of `https://arinzewebstudio.netlify.app` with your real domain, across:
- Every page's `<link rel="canonical">` and Open Graph/Twitter `og:url` / `og:image` tags
- `sitemap.xml`
- `robots.txt` (Sitemap line)
- The JSON‑LD block in `index.html`

## 4. Turn on real analytics
`js/main.js` only loads the analytics tag **after** a visitor accepts the cookie banner. Replace the placeholder `G-XXXXXXX` (in `index.html` and every other page's footer script block) with your real GA4 Measurement ID from analytics.google.com.

## 5. Get your logo showing in Google search results
Google pulls the icon from the largest valid favicon it can find (`logo-512.png`/`logo-192.png` are already linked) — but it only updates after Google **re-crawls** the site. To speed it up:
1. Verify the site in [Google Search Console](https://search.google.com/search-console).
2. Submit `sitemap.xml` there.
3. Use "Request Indexing" on the homepage.
This can still take days to a few weeks — that part is on Google's side, not the code.

## 6. One placeholder to double-check
The Contact page lists **"Based in: Lagos, Nigeria"** since no studio address was given. If that's wrong (or you'd rather not publish a city), update it in `contact.html` and `index.html`'s JSON-LD `areaServed` field.

## 7. What's already wired up
- Netlify Forms + spam honeypot + client-side validation + loading/error states → `thank-you.html`
- Custom `404.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest`
- Favicon set (16/32/180/192/512 + `.ico`) generated from your real headshot's brand mark
- Open Graph image, meta title + description on every page, alt text on every image
- Cookie banner (gates analytics until consent), sticky mobile call/WhatsApp bar
- Compressed image set (JPG + WebP, two sizes) for the homepage/about headshot
- `privacy-policy.html` and `terms-and-conditions.html` — written generically; have a look and adjust anything specific to how you actually handle client data/payments.

Optional: `build.py` + `pages_*.py` are the Python templates that generated these HTML files — keep them if you want an easy way to update shared header/footer content later, or delete them; Netlify ignores them either way since there's no build command.
