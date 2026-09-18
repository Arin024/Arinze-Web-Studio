from build import write, page, WHATSAPP_URL, TEL_URL, PHONE_DISPLAY, EMAIL

MAIN = f"""
  <section class="page-hero">
    <div class="container reveal is-visible">
      <span class="eyebrow-plain">Contact</span>
      <h1>Let's talk about your website.</h1>
      <p class="lede">Fill in the form and I'll reply within one business day, or reach me directly on WhatsApp or by phone for a faster response.</p>
    </div>
  </section>

  <section class="section-tight">
    <div class="container split">
      <div class="reveal">
        <div id="form-status" class="form-status" role="status"></div>
        <form
          id="contact-form"
          class="form-grid"
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="_gotcha"
          action="/thank-you.html"
        >
          <input type="hidden" name="form-name" value="contact">
          <p class="honeypot">
            <label>Don't fill this out if you're human: <input name="_gotcha"></label>
          </p>

          <div class="field">
            <label for="name">Full name</label>
            <input type="text" id="name" name="name" autocomplete="name" required>
            <span class="field-error" role="alert"></span>
          </div>

          <div class="field">
            <label for="email">Email address</label>
            <input type="email" id="email" name="email" autocomplete="email" required>
            <span class="field-error" role="alert"></span>
          </div>

          <div class="field">
            <label for="phone">Phone / WhatsApp <span class="hint">(optional)</span></label>
            <input type="tel" id="phone" name="phone" autocomplete="tel">
          </div>

          <div class="field">
            <label for="service">What do you need?</label>
            <select id="service" name="service">
              <option value="">Select an option</option>
              <option value="business-websites">Business Website</option>
              <option value="hotel-websites">Hotel &amp; Hospitality Website</option>
              <option value="wordpress">WordPress Development</option>
              <option value="redesign">Website Redesign</option>
              <option value="landing-pages">Landing Page</option>
              <option value="seo">SEO Setup</option>
              <option value="maintenance">Website Maintenance</option>
              <option value="other">Something else</option>
            </select>
          </div>

          <div class="field">
            <label for="message">Tell me about your project</label>
            <textarea id="message" name="message" required></textarea>
            <span class="field-error" role="alert"></span>
          </div>

          <button type="submit" class="btn btn-primary">
            <span class="spinner" aria-hidden="true"></span>
            <span class="btn-label">Send message</span>
          </button>
        </form>
      </div>

      <div class="reveal">
        <h2>Other ways to reach me</h2>
        <p>Prefer to talk it through? Call or message the same number below — it goes straight to me.</p>
        <ul style="list-style:none; padding:0; display:grid; gap:18px; margin: 26px 0;">
          <li>
            <strong style="display:block;">Phone &amp; WhatsApp</strong>
            <a href="{TEL_URL}">{PHONE_DISPLAY}</a> &middot; <a href="{WHATSAPP_URL}" target="_blank" rel="noopener">Open WhatsApp</a>
          </li>
          <li>
            <strong style="display:block;">Email</strong>
            <a href="mailto:{EMAIL}">{EMAIL}</a>
          </li>
          <li>
            <strong style="display:block;">Based in</strong>
            <span style="color:var(--slate);">Lagos, Nigeria &mdash; working with clients across Nigeria and remotely.</span>
          </li>
        </ul>
        <div class="quote-block">
          <p>Most projects start with a short WhatsApp chat before anything formal — feel free to just say hello.</p>
        </div>
      </div>
    </div>
  </section>
"""

write(
    "contact.html",
    page(
        title="Contact — Arinze Web Studio",
        description="Get in touch with Arinze Web Studio by form, WhatsApp, phone or email to start your website project.",
        path="contact.html",
        active="contact.html",
        main_html=MAIN,
    ),
)
