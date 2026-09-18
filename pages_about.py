from build import write, page, WHATSAPP_URL

MAIN = f"""
  <section class="page-hero">
    <div class="container reveal is-visible">
      <span class="eyebrow-plain">About</span>
      <h1>Hi, I'm Arinzechukwu Christian.</h1>
      <p class="lede">I'm a web developer and the founder of Arinze Web Studio. I help hotels and small businesses build modern websites that make it easier for customers to discover, trust and contact them online.</p>
    </div>
  </section>

  <section class="section-tight">
    <div class="container split">
      <div class="about-photo reveal">
        <picture>
          <source srcset="/assets/img/arinze-headshot-800.webp" type="image/webp">
          <img src="/assets/img/arinze-headshot-800.jpg" alt="Arinzechukwu Christian, founder and web developer at Arinze Web Studio" width="800" height="1066" loading="lazy">
        </picture>
      </div>
      <div class="reveal">
        <h2>Why I do this</h2>
        <p>Most small businesses lose customers before a conversation even starts — because their website is slow, hard to read on a phone, or just doesn't exist yet. I started Arinze Web Studio to fix that specific problem: a website that works as hard as the business behind it.</p>
        <p>I work closely with hotels and hospitality businesses in particular, because the stakes are clear — a guest who can't quickly see your rooms, rates and contact details will simply book somewhere else. Every site I build is judged against one question: does this make it easier to say yes?</p>
        <h2>How I work</h2>
        <p>You deal with me directly, from our first message to the site going live. I keep the process simple: understand your business, plan the pages that matter, build and test on real phones, then launch and stay reachable for the small fixes every new site needs.</p>
        <div class="tag-row">
          <span class="tag">Web Development</span>
          <span class="tag">WordPress</span>
          <span class="tag">Hotel &amp; Hospitality Sites</span>
          <span class="tag">SEO Fundamentals</span>
          <span class="tag">Netlify &amp; GitHub</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section-dark">
    <div class="container center-narrow reveal">
      <h2>Let's build something your customers can find.</h2>
      <p>Send a message about your business and I'll get back to you within one business day.</p>
      <div class="btn-row" style="justify-content:center;">
        <a class="btn btn-primary" href="/contact.html">Start your project</a>
        <a class="btn btn-outline on-dark" href="{WHATSAPP_URL}" target="_blank" rel="noopener">Chat on WhatsApp</a>
      </div>
    </div>
  </section>
"""

write(
    "about.html",
    page(
        title="About — Arinze Web Studio",
        description="Meet Arinzechukwu Christian, web developer and founder of Arinze Web Studio, building modern websites for hotels and small businesses.",
        path="about.html",
        active="about.html",
        main_html=MAIN,
    ),
)
