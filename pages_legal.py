from build import write, page, EMAIL

LAST_UPDATED = "September 2026"

PRIVACY_MAIN = f"""
  <section class="page-hero">
    <div class="container reveal is-visible">
      <span class="eyebrow-plain">Legal</span>
      <h1>Privacy Policy</h1>
      <p class="lede">Last updated: {LAST_UPDATED}</p>
    </div>
  </section>

  <section class="section-tight">
    <div class="container" style="max-width: 780px;">
      <div class="reveal">
        <p>This policy explains what information Arinze Web Studio ("we", "us", "the Studio") collects when you visit this website, and how it's used.</p>

        <h2>Information we collect</h2>
        <p>When you use the contact form, we collect the information you type in: your name, email address, phone number (if given), and your message. This is used only to reply to your enquiry.</p>
        <p>Like most websites, we also collect basic technical information automatically through analytics — such as which pages are visited, roughly how long for, and the general type of device used. This helps us understand how the site is used and where it can be improved.</p>

        <h2>Cookies</h2>
        <p>This site uses a small number of cookies. Some are required for the site to function; others are only set once you accept the cookie banner and are used for analytics. You can decline non-essential cookies from that banner at any time, and can clear cookies through your browser settings.</p>

        <h2>How your information is used</h2>
        <ul style="color:var(--slate); padding-left:20px; display:grid; gap:8px;">
          <li>To respond to messages sent through the contact form</li>
          <li>To understand overall site usage and improve the website</li>
          <li>We do not sell your information to third parties</li>
        </ul>

        <h2>Third-party services</h2>
        <p>Contact form submissions are processed by Netlify Forms, our website hosting provider, in order to deliver your message to us. Anonymized usage statistics are collected via Google Analytics once cookie consent is given. Each of these providers has its own privacy policy governing how it handles data.</p>

        <h2>Data retention</h2>
        <p>We keep contact form submissions only for as long as needed to respond to your enquiry and keep a reasonable business record, after which they may be deleted.</p>

        <h2>Your rights</h2>
        <p>You can ask us what information we hold about you, request a correction, or request deletion, by emailing <a href="mailto:{EMAIL}">{EMAIL}</a>.</p>

        <h2>Contact</h2>
        <p>Questions about this policy can be sent to <a href="mailto:{EMAIL}">{EMAIL}</a>.</p>

        <hr class="rule">
        <p style="font-size:.88rem;">This policy is provided as a general template and is not legal advice. We recommend having it reviewed by a qualified professional before relying on it, especially if you collect additional personal data in future.</p>
      </div>
    </div>
  </section>
"""

write(
    "privacy-policy.html",
    page(
        title="Privacy Policy — Arinze Web Studio",
        description="How Arinze Web Studio collects, uses and protects information submitted through this website.",
        path="privacy-policy.html",
        active="",
        main_html=PRIVACY_MAIN,
    ),
)

TERMS_MAIN = f"""
  <section class="page-hero">
    <div class="container reveal is-visible">
      <span class="eyebrow-plain">Legal</span>
      <h1>Terms &amp; Conditions</h1>
      <p class="lede">Last updated: {LAST_UPDATED}</p>
    </div>
  </section>

  <section class="section-tight">
    <div class="container" style="max-width: 780px;">
      <div class="reveal">
        <p>These terms apply to your use of this website and to project work carried out by Arinze Web Studio ("we", "us", "the Studio").</p>

        <h2>Using this website</h2>
        <p>The content on this site is for general information about our services. We keep it as accurate and up to date as we reasonably can, but we don't guarantee it's error-free at every moment.</p>

        <h2>Project engagements</h2>
        <p>Specific project scope, pricing, timelines and deliverables are agreed separately with each client, typically over WhatsApp, email or a written quote, before work begins. These terms cover the website only; a project's own agreement takes precedence for that project.</p>

        <h2>Intellectual property</h2>
        <p>Unless otherwise agreed in writing, the text, images and design of this website belong to Arinze Web Studio and may not be copied or reused without permission. Ownership of a client's finished website is transferred as agreed in that project's own terms.</p>

        <h2>Limitation of liability</h2>
        <p>We aim to deliver reliable, well-tested websites, but we can't guarantee that any website will be free of every possible issue, or that it will achieve a particular business result. To the extent permitted by law, we aren't liable for indirect or consequential losses arising from use of this website or a delivered project.</p>

        <h2>Links to other sites</h2>
        <p>This site links to external sites, including client project examples. We aren't responsible for the content or practices of those third-party sites.</p>

        <h2>Changes to these terms</h2>
        <p>We may update these terms from time to time. The version on this page is always the current one.</p>

        <h2>Contact</h2>
        <p>Questions about these terms can be sent to <a href="mailto:{EMAIL}">{EMAIL}</a>.</p>

        <hr class="rule">
        <p style="font-size:.88rem;">This page is provided as a general template and is not legal advice. We recommend having it reviewed by a qualified professional for your specific situation.</p>
      </div>
    </div>
  </section>
"""

write(
    "terms-and-conditions.html",
    page(
        title="Terms & Conditions — Arinze Web Studio",
        description="Terms and conditions for using the Arinze Web Studio website and engaging the Studio for project work.",
        path="terms-and-conditions.html",
        active="",
        main_html=TERMS_MAIN,
    ),
)
