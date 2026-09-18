from build import write, page, WHATSAPP_URL

SERVICES = [
    ("business-websites", "Business Websites",
     "A modern, mobile-ready website for a company that wants to be taken seriously the moment someone searches its name.",
     ["Home, About, Services and Contact pages built around your business", "Mobile-first layout, tested on real phone screen sizes", "Contact form and click-to-call / WhatsApp buttons", "Google-friendly page titles, descriptions and structure"]),
    ("hotel-websites", "Hotel & Hospitality Websites",
     "A booking-friendly site for a hotel, guest house or resort — built so a guest can see your rooms and reach you in under a minute.",
     ["Room and suite galleries with rates", "Amenities, location and policies laid out clearly", "Direct call and WhatsApp booking buttons", "Fast-loading images so galleries don't stall on mobile data"]),
    ("wordpress", "WordPress Development",
     "A custom WordPress build for businesses that want to edit their own pages after launch, without breaking the design.",
     ["Custom theme or carefully configured page builder", "Editable sections your team can update without code", "Security basics: updates, backups, spam protection", "Handover walkthrough so you're not stuck without me"]),
    ("redesign", "Website Redesign",
     "A rebuild of an outdated, slow or hard-to-use website into something that matches how your business runs today.",
     ["Content audit — what to keep, cut or rewrite", "Modern, faster-loading design on the same or new domain", "301 redirects set up so you don't lose existing search rankings", "Before/after review before anything goes live"]),
    ("landing-pages", "Landing Pages",
     "A single, focused page built around one product, offer or campaign — built to convert, not to explain everything about your business.",
     ["One clear call to action above the fold", "Copy and layout built around a single goal", "Fast load time for paid traffic and social ads", "Simple analytics so you can see what's working"]),
    ("seo", "SEO Setup",
     "The technical groundwork so search engines can find, understand and rank your site — done properly at launch, not bolted on later.",
     ["Meta titles and descriptions on every page", "XML sitemap and robots.txt submitted to Google", "Structured data (schema) for your business", "Image compression and alt text for every image"]),
    ("maintenance", "Website Maintenance",
     "Ongoing care after launch — so small requests don't pile up and your site keeps working the way it did on day one.",
     ["Content updates: text, images, prices, new pages", "Uptime checks and prompt fixes if something breaks", "Regular backups", "A direct line to me on WhatsApp for quick changes"]),
]

rows = []
for anchor, title, desc, points in SERVICES:
    li_html = "".join(f"<li>{p}</li>" for p in points)
    rows.append(f"""
    <article class="service-detail" id="{anchor}" style="padding: 44px 0; border-bottom:1px solid var(--slate-200);">
      <div class="split">
        <div class="reveal">
          <h2>{title}</h2>
          <p class="lede">{desc}</p>
          <a class="btn btn-primary" href="/contact.html?service={anchor}">Get a quote</a>
        </div>
        <div class="reveal">
          <ul style="margin:0; padding-left:20px; color:var(--slate); display:grid; gap:10px;">{li_html}</ul>
        </div>
      </div>
    </article>""")

MAIN = f"""
  <section class="page-hero">
    <div class="container reveal is-visible">
      <span class="eyebrow-plain">Services</span>
      <h1>Everything you need to launch and keep a website that works.</h1>
      <p class="lede">From a first business website to keeping an existing one running smoothly, here's exactly what's included at each stage.</p>
    </div>
  </section>

  <section class="section-tight">
    <div class="container">
      {"".join(rows)}
    </div>
  </section>

  <section class="section-dark">
    <div class="container center-narrow reveal">
      <h2>Not sure which service fits?</h2>
      <p>Tell me what you're trying to achieve and I'll recommend the simplest option that gets you there.</p>
      <div class="btn-row" style="justify-content:center;">
        <a class="btn btn-primary" href="/contact.html">Start your project</a>
        <a class="btn btn-outline on-dark" href="{WHATSAPP_URL}" target="_blank" rel="noopener">Chat on WhatsApp</a>
      </div>
    </div>
  </section>
"""

write(
    "services.html",
    page(
        title="Services — Arinze Web Studio",
        description="Business websites, hotel & hospitality sites, WordPress development, redesigns, landing pages, SEO setup and ongoing maintenance.",
        path="services.html",
        active="services.html",
        main_html=MAIN,
    ),
)
