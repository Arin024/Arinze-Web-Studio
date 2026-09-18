from build import write, page, WHATSAPP_URL

THANKS_MAIN = f"""
  <section class="status-page">
    <div class="container center-narrow reveal is-visible">
      <span class="eyebrow-plain">Message sent</span>
      <h1>Thank you — your message is in.</h1>
      <p class="lede">I reply to every enquiry personally, usually within one business day. If it's urgent, message me directly on WhatsApp.</p>
      <div class="btn-row" style="justify-content:center;">
        <a class="btn btn-primary" href="/">Back to home</a>
        <a class="btn btn-outline" href="{WHATSAPP_URL}" target="_blank" rel="noopener">Chat on WhatsApp</a>
      </div>
    </div>
  </section>
"""

write(
    "thank-you.html",
    page(
        title="Thank You — Arinze Web Studio",
        description="Thanks for reaching out to Arinze Web Studio. Your message has been received and I'll reply within one business day.",
        path="thank-you.html",
        active="",
        main_html=THANKS_MAIN,
    ),
)

NOT_FOUND_MAIN = f"""
  <section class="status-page">
    <div class="container center-narrow reveal is-visible">
      <p class="status-code">404</p>
      <h1>This page has moved, or never existed.</h1>
      <p class="lede">The link you followed may be outdated. Try the homepage, or one of the pages below.</p>
      <div class="btn-row" style="justify-content:center;">
        <a class="btn btn-primary" href="/">Back to home</a>
        <a class="btn btn-outline" href="/contact.html">Contact me</a>
      </div>
      <p style="margin-top:36px;"><a href="/services.html">Services</a> &middot; <a href="/work.html">Work</a> &middot; <a href="/about.html">About</a></p>
    </div>
  </section>
"""

write(
    "404.html",
    page(
        title="Page Not Found — Arinze Web Studio",
        description="The page you're looking for doesn't exist. Head back to the Arinze Web Studio homepage.",
        path="404.html",
        active="",
        main_html=NOT_FOUND_MAIN,
    ),
)
