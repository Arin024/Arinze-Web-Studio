from build import write, page, WHATSAPP_URL

MAIN = f"""
  <section class="page-hero">
    <div class="container reveal is-visible">
      <span class="eyebrow-plain">Work</span>
      <h1>Recent projects.</h1>
      <p class="lede">A studio this size wins by being selective — here are two hospitality projects built end to end, from structure to launch.</p>
    </div>
  </section>

  <section class="section-tight">
    <div class="container">
      <article class="reveal" style="padding: 40px 0; border-top:1px solid var(--slate-200);">
        <div class="split">
          <a class="work-card" href="https://arin024.github.io/pointplux-hotel-2/index.html" target="_blank" rel="noopener">
            <div class="browser-chrome"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="url">arin024.github.io/pointplux-hotel-2</span></div>
            <div class="work-thumb"><div class="work-placeholder">PointPlux</div></div>
          </a>
          <div>
            <span class="work-tag">Hotel website</span>
            <h2>PointPlux Hotel</h2>
            <p>A hotel website built around what a prospective guest actually wants to see first: rooms, rates and how to reach the front desk. The layout keeps the booking path short — from the homepage to a room gallery to a direct contact method, without unnecessary steps in between.</p>
            <ul style="color:var(--slate); padding-left:20px; display:grid; gap:8px; margin-bottom:20px;">
              <li>Room and amenity galleries</li>
              <li>Mobile-first layout for guests browsing on the go</li>
              <li>Clear contact path for reservations</li>
            </ul>
            <a class="btn btn-outline" href="https://arin024.github.io/pointplux-hotel-2/index.html" target="_blank" rel="noopener">Visit live site</a>
          </div>
        </div>
      </article>

      <article class="reveal" style="padding: 40px 0; border-top:1px solid var(--slate-200); border-bottom:1px solid var(--slate-200);">
        <div class="split">
          <div>
            <span class="work-tag">Hotel website</span>
            <h2>The Ultimate Palace Hotel</h2>
            <p>A full hotel presence covering rooms, facilities and location — built to give a first-time visitor enough confidence to book without needing to call and ask basic questions first. The site is live on its own custom domain.</p>
            <ul style="color:var(--slate); padding-left:20px; display:grid; gap:8px; margin-bottom:20px;">
              <li>Custom domain setup</li>
              <li>Facilities and location details laid out clearly</li>
              <li>Built for guests booking from a phone</li>
            </ul>
            <a class="btn btn-outline" href="https://theultimatepalacehotel.com/" target="_blank" rel="noopener">Visit live site</a>
          </div>
          <a class="work-card" href="https://theultimatepalacehotel.com/" target="_blank" rel="noopener">
            <div class="browser-chrome"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="url">theultimatepalacehotel.com</span></div>
            <div class="work-thumb"><div class="work-placeholder">Ultimate Palace</div></div>
          </a>
        </div>
      </article>
    </div>
  </section>

  <section class="section-dark">
    <div class="container center-narrow reveal">
      <h2>Your business could be next.</h2>
      <p>If you run a hotel or small business and need a site that actually brings in bookings and enquiries, let's talk.</p>
      <div class="btn-row" style="justify-content:center;">
        <a class="btn btn-primary" href="/contact.html">Start your project</a>
        <a class="btn btn-outline on-dark" href="{WHATSAPP_URL}" target="_blank" rel="noopener">Chat on WhatsApp</a>
      </div>
    </div>
  </section>
"""

write(
    "work.html",
    page(
        title="Work — Arinze Web Studio",
        description="See recent hotel and hospitality websites built by Arinze Web Studio, including PointPlux Hotel and The Ultimate Palace Hotel.",
        path="work.html",
        active="work.html",
        main_html=MAIN,
    ),
)
