#!/usr/bin/env python3
import os

ROOT = os.path.dirname(os.path.abspath(__file__))
DOMAIN = "https://arinzewebstudio.netlify.app"  # placeholder — update once a custom domain is live
PHONE_INTL = "2348160754659"
PHONE_DISPLAY = "+234 816 075 4659"
EMAIL = "nwajiaku0chris@gmail.com"
WHATSAPP_URL = f"https://wa.me/{PHONE_INTL}"
TEL_URL = f"tel:+{PHONE_INTL}"

NAV_ITEMS = [
    ("index.html", "Home"),
    ("services.html", "Services"),
    ("work.html", "Work"),
    ("about.html", "About"),
    ("contact.html", "Contact"),
]


def head(title, description, path, og_type="website"):
    canonical = f"{DOMAIN}/{path}" if path != "index.html" else f"{DOMAIN}/"
    return f"""<meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{description}">
  <link rel="canonical" href="{canonical}">

  <link rel="icon" href="/assets/favicon/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon/logo-32.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/favicon/logo-192.png">
  <link rel="apple-touch-icon" href="/assets/favicon/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="theme-color" content="#0D172A">

  <meta property="og:type" content="{og_type}">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{description}">
  <meta property="og:url" content="{canonical}">
  <meta property="og:image" content="{DOMAIN}/assets/img/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:site_name" content="Arinze Web Studio">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{title}">
  <meta name="twitter:description" content="{description}">
  <meta name="twitter:image" content="{DOMAIN}/assets/img/og-image.jpg">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
"""


def org_schema():
    return f"""  <script type="application/ld+json">
  {{
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Arinze Web Studio",
    "founder": {{
      "@type": "Person",
      "name": "Nwajiaku Arinzechukwu Christian"
    }},
    "url": "{DOMAIN}/",
    "logo": "{DOMAIN}/assets/img/logo-mark-512.png",
    "image": "{DOMAIN}/assets/img/og-image.jpg",
    "email": "mailto:{EMAIL}",
    "telephone": "+{PHONE_INTL}",
    "priceRange": "$$",
    "areaServed": "Nigeria",
    "sameAs": [
      "{WHATSAPP_URL}"
    ],
    "makesOffer": [
      {{"@type": "Offer", "itemOffered": {{"@type": "Service", "name": "Business Websites"}}}},
      {{"@type": "Offer", "itemOffered": {{"@type": "Service", "name": "Hotel & Hospitality Websites"}}}},
      {{"@type": "Offer", "itemOffered": {{"@type": "Service", "name": "WordPress Development"}}}}
    ]
  }}
  </script>
"""


def header(active):
    links = []
    for href, label in NAV_ITEMS:
        current = ' aria-current="page"' if href == active else ""
        links.append(f'<li><a href="/{href}"{current}>{label}</a></li>')
    links_html = "\n          ".join(links)
    return f"""  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="container">
      <a class="brand" href="/">
        <img class="brand-mark" src="/assets/favicon/logo-32.png" width="34" height="34" alt="" loading="eager">
        <span class="brand-name">Arinze <b>Web Studio</b></span>
      </a>
      <nav class="main-nav" id="main-nav" aria-label="Primary">
        <ul>
          {links_html}
        </ul>
        <a class="nav-cta" href="/contact.html">Start a project</a>
      </nav>
      <button class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
    </div>
  </header>
"""


def footer():
    return f"""  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="/" style="color:#fff;">
            <img class="brand-mark" src="/assets/favicon/logo-32.png" width="34" height="34" alt="" loading="lazy">
            <span class="brand-name">Arinze Web Studio</span>
          </a>
          <p>Modern websites for businesses that want to grow online, built by a developer who answers his own phone.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><a href="/services.html#business-websites">Business Websites</a></li>
            <li><a href="/services.html#hotel-websites">Hotel &amp; Hospitality Websites</a></li>
            <li><a href="/services.html#wordpress">WordPress Development</a></li>
            <li><a href="/services.html#redesign">Website Redesign</a></li>
            <li><a href="/services.html#landing-pages">Landing Pages</a></li>
            <li><a href="/services.html#seo">SEO Setup</a></li>
            <li><a href="/services.html#maintenance">Website Maintenance</a></li>
          </ul>
        </div>
        <div>
          <h4>Studio</h4>
          <ul>
            <li><a href="/about.html">About</a></li>
            <li><a href="/work.html">Work</a></li>
            <li><a href="/contact.html">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Get in touch</h4>
          <ul>
            <li><a href="{TEL_URL}">{PHONE_DISPLAY}</a></li>
            <li><a href="{WHATSAPP_URL}" target="_blank" rel="noopener">WhatsApp chat</a></li>
            <li><a href="mailto:{EMAIL}">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; <span class="current-year">2026</span> Arinze Web Studio. All rights reserved.</span>
        <span class="legal-links">
          <a href="/privacy-policy.html">Privacy Policy</a>
          <a href="/terms-and-conditions.html">Terms &amp; Conditions</a>
        </span>
      </div>
    </div>
  </footer>
"""


def sticky_cta():
    return f"""  <div class="sticky-cta" aria-label="Quick contact">
    <a class="call" href="{TEL_URL}">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      Call now
    </a>
    <a class="whatsapp" href="{WHATSAPP_URL}" target="_blank" rel="noopener">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.5.1-.3-.1-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.2-.4.1-.2 0-.4 0-.5-.1-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.3 0 1.4 1 2.7 1.1 2.9.1.2 2 3 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/><path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.5-1.2l-.3-.2-3.2 1 .9-3.1-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>
      WhatsApp
    </a>
  </div>
"""


def cookie_banner():
    return """  <div class="cookie-banner" id="cookie-banner" role="dialog" aria-label="Cookie notice">
    <p>We use cookies to understand how visitors use this site and improve it. See our <a href="/privacy-policy.html" style="color:#fff;text-decoration:underline;">Privacy Policy</a>.</p>
    <div class="cookie-actions">
      <button type="button" class="decline">Decline</button>
      <button type="button" class="accept">Accept</button>
    </div>
  </div>
"""


ANALYTICS_SNIPPET = """  <!-- Analytics: loads only after cookie consent (see js/main.js). Replace G-XXXXXXX with the real GA4 ID before launch. -->
  <script id="analytics-script" data-src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX" async></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){ dataLayer.push(arguments); }
    window.addEventListener('analytics-consent-granted', function () {
      gtag('js', new Date());
      gtag('config', 'G-XXXXXXX', { anonymize_ip: true });
    });
  </script>
"""


def page(title, description, path, active, main_html, og_type="website", body_class=""):
    cls = f' class="{body_class}"' if body_class else ""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
{head(title, description, path, og_type)}{org_schema() if path == "index.html" else ""}</head>
<body{cls}>
{header(active)}
  <main id="main">
{main_html}
  </main>
{footer()}
{sticky_cta()}
{cookie_banner()}
{ANALYTICS_SNIPPET}
  <script src="/js/main.js" defer></script>
</body>
</html>
"""


def write(path, content):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(content)
    print("wrote", path, len(content), "bytes")


if __name__ == "__main__":
    print("DOMAIN placeholder:", DOMAIN)
