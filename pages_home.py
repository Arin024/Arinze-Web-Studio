from build import write, page, WHATSAPP_URL, TEL_URL, PHONE_DISPLAY, EMAIL

MAIN = f"""
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy reveal is-visible">
        <span class="hero-cta-badge"><span class="dot"></span> Booking projects for Q4 2026</span>
        <h1>Modern websites for businesses that want to grow online.</h1>
        <p class="lede">I design and build fast, mobile-ready websites for hotels and small businesses — the kind that make it easy for a customer to discover you, trust you, and get in touch.</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="/contact.html">Start your project</a>
          <a class="btn btn-outline on-dark" href="{WHATSAPP_URL}" target="_blank" rel="noopener">Chat on WhatsApp</a>
        </div>
        <div class="hero-stats">
          <div><b>2+</b><span>Hotel &amp; hospitality sites shipped</span></div>
          <div><b>100%</b><span>Mobile-first builds</span></div>
          <div><b>1</b><span>Developer you talk to directly</span></div>
        </div>
      </div>
      <div class="hero-visual reveal is-visible">
        <div class="hero-frame">
          <div class="hero-bp" aria-hidden="true"></div>
          <span class="corner-tick tl" aria-hidden="true"></span>
          <span class="corner-tick br" aria-hidden="true"></span>
          <picture>
            <source srcset="/assets/img/arinze-headshot-480.webp" type="image/webp">
            <img src="/assets/img/arinze-headshot-480.jpg" alt="Arinzechukwu Christian, founder of Arinze Web Studio, standing in an office" width="480" height="640" loading="eager">
          </picture>
        </div>
      </div>
    </div>
  </section>

  <section aria-labelledby="services-heading">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow-plain">What I build</span>
        <h2 id="services-heading">Seven ways to get your business online properly.</h2>
        <p>Every project starts from the same brief: a website that loads fast, reads clearly on a phone, and gives a visitor a reason to call, message or book.</p>
      </div>
      <div class="service-list reveal">
        <div class="service-row">
          <span class="service-index">01</span>
          <div><h3>Business Websites</h3><p>A clear, credible site for a company that needs to show up well the moment someone searches its name.</p></div>
          <a class="service-link" href="/services.html#business-websites">Learn more &rarr;</a>
        </div>
        <div class="service-row">
          <span class="service-index">02</span>
          <div><h3>Hotel &amp; Hospitality Websites</h3><p>Room galleries, rates, and a booking path that's obvious on a phone screen, not just a desktop monitor.</p></div>
          <a class="service-link" href="/services.html#hotel-websites">Learn more &rarr;</a>
        </div>
        <div class="service-row">
          <span class="service-index">03</span>
          <div><h3>WordPress Development</h3><p>A custom WordPress build you can update yourself, without breaking the design.</p></div>
          <a class="service-link" href="/services.html#wordpress">Learn more &rarr;</a>
        </div>
        <div class="service-row">
          <span class="service-index">04</span>
          <div><h3>Website Redesign</h3><p>Take an outdated or slow site and rebuild it into something that matches how the business runs today.</p></div>
          <a class="service-link" href="/services.html#redesign">Learn more &rarr;</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section-dark" aria-labelledby="work-heading">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow-plain">Recent work</span>
        <h2 id="work-heading">Two hotel websites, built to get guests booking.</h2>
        <p>A look at recent hospitality builds — see the full case studies on the Work page.</p>
      </div>
      <div class="work-grid reveal">
        <a class="work-card" href="https://arin024.github.io/pointplux-hotel-2/index.html" target="_blank" rel="noopener">
          <div class="browser-chrome"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="url">arin024.github.io/pointplux-hotel-2</span></div>
          <div class="work-thumb"><div class="work-placeholder">PointPlux</div></div>
          <div class="work-body">
            <span class="work-tag">Hotel website</span>
            <h3>PointPlux Hotel</h3>
            <p>A room-first hotel site with a gallery, amenities and a direct contact path for reservations.</p>
            <span class="work-visit">Visit live site &rarr;</span>
          </div>
        </a>
        <a class="work-card" href="https://theultimatepalacehotel.com/" target="_blank" rel="noopener">
          <div class="browser-chrome"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="url">theultimatepalacehotel.com</span></div>
          <div class="work-thumb"><div class="work-placeholder">Ultimate Palace</div></div>
          <div class="work-body">
            <span class="work-tag">Hotel website</span>
            <h3>The Ultimate Palace Hotel</h3>
            <p>A full hotel presence covering rooms, facilities and location, built to be found and trusted by first-time guests.</p>
            <span class="work-visit">Visit live site &rarr;</span>
          </div>
        </a>
      </div>
    </div>
  </section>

  <section aria-labelledby="quote-heading">
    <div class="container split">
      <div class="reveal">
        <span class="eyebrow-plain">Why work with a studio of one</span>
        <h2 id="quote-heading">You talk to the person who builds your site — start to finish.</h2>
        <p>No account manager relaying your feedback to a developer you'll never meet. You message me directly on WhatsApp or by phone, and I build, test and launch the site myself.</p>
        <div class="tag-row">
          <span class="tag">Direct WhatsApp access</span>
          <span class="tag">Fixed project scope</span>
          <span class="tag">Fast turnaround</span>
        </div>
      </div>
      <div class="quote-block reveal">
        <p>&ldquo;A website should make it easier for a customer to say yes — to book a room, send a message, or pick up the phone. Everything I build works backward from that.&rdquo;</p>
        <p class="quote-cite">Arinzechukwu Christian, Founder</p>
      </div>
    </div>
  </section>

  <section class="section-dark" aria-labelledby="cta-heading">
    <div class="container center-narrow reveal">
      <h2 id="cta-heading">Ready to get your business online?</h2>
      <p>Tell me a little about your business and I'll reply with next steps within one business day.</p>
      <div class="btn-row" style="justify-content:center;">
        <a class="btn btn-primary" href="/contact.html">Start your project</a>
        <a class="btn btn-outline on-dark" href="{WHATSAPP_URL}" target="_blank" rel="noopener">Chat on WhatsApp</a>
      </div>
    </div>
  </section>
"""

write(
    "index.html",
    page(
        title="Arinze Web Studio — Websites for Hotels & Small Businesses",
        description="Arinze Web Studio builds fast, mobile-ready websites for hotels and small businesses. Founder-led, direct WhatsApp support, launch-ready in weeks.",
        path="index.html",
        active="index.html",
        main_html=MAIN,
    ),
)
