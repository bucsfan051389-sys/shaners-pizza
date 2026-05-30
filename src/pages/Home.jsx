import React from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal.jsx";
import Seo, { breadcrumbSchema } from "../components/Seo.jsx";

const PIES = [
  {
    img: "/img/pizza-margarita.jpg",
    name: "Margarita",
    tag: "House classic",
    price: "$18 / $20 / $22",
    desc: "Olive oil, tomato, fresh basil, mozzarella, parmesan, romano. Clean, classic, thin.",
  },
  {
    img: "/img/pizza-shanes-favorite.jpg",
    name: "Shane's Favorite",
    tag: "From the owner",
    price: "$18 / $20 / $22",
    desc: "Pepperoni, sausage, red onions, mushrooms. The pie Shane himself orders most.",
  },
  {
    img: "/img/pizza-supreme.jpg",
    name: "Supreme",
    tag: "Loaded",
    price: "$21 / $23 / $25",
    desc: "Pepperoni, sausage, ham, red onions, mushrooms, green peppers. The full lineup.",
  },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Best Thin Crust Pizza in Sarasota Since 1991"
        description="Shaner's Pizza in Gulf Gate Sarasota serves thin crust pizza, wings, hoagies and a full sports bar. Owned by former MLB pitcher Shane Rawley. Order online or call (941) 927-2708."
        path="/"
        schema={breadcrumbSchema([{ name: "Home", path: "/" }])}
      />

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg-glow"></div>
        <div className="hero-grid">
          <div className="hero-text">
            <span className="eyebrow"><span className="eyebrow-dot"></span> Open 7 days · Gulf Gate Village</span>
            <h1 className="h-display">
              <span className="line">Sarasota's</span>
              <span className="line accent italic-serif">thin crust pizza,</span>
              <span className="line">since 1991.</span>
            </h1>
            <p className="hero-lead">
              Hand-tossed thin crust pizza, fresh wings, hoagies from the Bronx playbook, and a full sports bar. Shane Rawley's been doing this for more than thirty years and counting.
            </p>
            <div className="hero-cta-row">
              <a href="#order" className="btn btn-primary">Order Online</a>
              <Link to="/menu" className="btn btn-ghost btn-arrow">See the menu</Link>
            </div>
            <div className="hero-meta">
              <div className="hero-meta-item">
                <span className="num">1991</span>
                <span className="label">Open since</span>
              </div>
              <div className="hero-meta-item">
                <span className="num">30+</span>
                <span className="label">Years in Gulf Gate</span>
              </div>
              <div className="hero-meta-item">
                <span className="num">4.7★</span>
                <span className="label">208 reviews</span>
              </div>
            </div>
          </div>

          {/* Static pizza, rings/orbits still rotating around it */}
          <div className="pizza-stage">
            <div className="pizza-outer-ring" aria-hidden="true">
              <svg viewBox="0 0 600 600">
                <defs>
                  <path id="ring" d="M 300,300 m -270,0 a 270,270 0 1,1 540,0 a 270,270 0 1,1 -540,0" />
                </defs>
                <text>
                  <textPath href="#ring">
                    ✦ Thin crust pizza ✦ Hand-tossed daily ✦ Since 1991 ✦ Sports bar ✦ Wings ✦ Hoagies ✦ Gulf Gate Sarasota ✦
                  </textPath>
                </text>
              </svg>
            </div>

            <div className="pizza-orbit-2" aria-hidden="true"></div>
            <div className="pizza-orbit-1" aria-hidden="true"></div>

            <div className="pizza-disc-wrap">
              <div className="pizza-glow" aria-hidden="true"></div>
              <div className="pizza-img">
                <img src="/img/pizza-hero-v4.jpg" alt="Shaner's full thin crust square-cut pepperoni and sausage pizza on a wooden board with pizza cutter" />
              </div>
            </div>

            <div className="steam" aria-hidden="true">
              <div className="steam-puff" style={{ left: "42%", animationDelay: "0s" }}></div>
              <div className="steam-puff" style={{ left: "50%", animationDelay: "1s" }}></div>
              <div className="steam-puff" style={{ left: "55%", animationDelay: "2s" }}></div>
              <div className="steam-puff" style={{ left: "48%", animationDelay: "0.5s" }}></div>
              <div className="steam-puff" style={{ left: "58%", animationDelay: "1.5s" }}></div>
            </div>

            <div className="pizza-stamp" aria-hidden="true">
              <span className="num">EST</span>
              <span className="label">1991</span>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <section className="ticker">
        <div className="ticker-track">
          <span className="ticker-item">Thin crust pizza</span>
          <span className="ticker-item">Wings & hoagies</span>
          <span className="ticker-item">Full sports bar</span>
          <span className="ticker-item">Open since 1991</span>
          <span className="ticker-item">Gulf Gate Village</span>
          <span className="ticker-item">Thin crust pizza</span>
          <span className="ticker-item">Wings & hoagies</span>
          <span className="ticker-item">Full sports bar</span>
          <span className="ticker-item">Open since 1991</span>
          <span className="ticker-item">Gulf Gate Village</span>
        </div>
      </section>

      {/* SHANE'S WELCOME */}
      <section className="section container">
        <div className="story">
          <Reveal className="story-img">
            <img src="/img/shane-portrait.jpg" alt="Shane Rawley, owner of Shaner's Pizza" loading="lazy" />
            <div className="story-stamp">
              <span className="num">1991</span>
              <span className="label">Open in<br />Gulf Gate</span>
            </div>
          </Reveal>

          <Reveal className="story-text">
            <span className="eyebrow">A note from Shane</span>
            <h2 className="h-2">Hello friends. Welcome to Shaner's.</h2>
            <p>
              Hard to believe I've been selling pizza more than twice as long as I played baseball. I still might have an inning in me, but I'd have a tough time covering first base on a grounder.
            </p>
            <p>
              Stop in and ask me anything baseball. I love talking to the kids, and I'll show you a card trick if you let me. They might not be good, but they're fun for me.
            </p>

            <div className="story-quote">
              <p>"Pizza, wings, a cold beer, a game on the wall. That's what this place is. Always has been."</p>
              <cite>Shane Rawley, Owner</cite>
            </div>

            <Link to="/about" className="btn btn-ghost btn-arrow">Read Shane's full story</Link>
          </Reveal>
        </div>
      </section>

      {/* SIGNATURE PIES */}
      <section className="section pillars">
        <div className="container">
          <Reveal className="sec-head">
            <div className="text">
              <span className="eyebrow">Specialty pies</span>
              <h2 className="h-2">Our specialty thin crust pizzas</h2>
            </div>
            <p className="text-muted" style={{ maxWidth: "38ch" }}>
              Five specialty pies. Twenty toppings. Three sizes. Dough made fresh every day.
            </p>
          </Reveal>

          <div className="pies-grid">
            {PIES.map((p, i) => (
              <Reveal key={p.name} className="pie-card" delay={i * 0.08}>
                <div className="pie-img">
                  <img src={p.img} alt={`${p.name} thin crust pizza at Shaner's`} loading="lazy" />
                  <div className="pie-price">{p.price}</div>
                </div>
                <div className="pie-body">
                  <div className="pie-tag">{p.tag}</div>
                  <h3 className="h-3">{p.name}</h3>
                  <p>{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 56 }}>
            <Link to="/menu" className="btn btn-ghost btn-arrow">See the full menu</Link>
          </div>
        </div>
      </section>

      {/* WHAT WE'RE ABOUT (pillars) */}
      <section className="section container">
        <Reveal className="sec-head center">
          <span className="eyebrow">What we do</span>
          <h2 className="h-2">Pizza, wings, and a full sports bar in Gulf Gate</h2>
        </Reveal>

        <div className="pillar-grid">
          <Reveal className="pillar">
            <div className="pillar-num">01</div>
            <div className="pillar-icon">🍕</div>
            <h3 className="h-3">Thin crust pizza</h3>
            <p>Hand-tossed thin crust, dough fresh daily, twenty toppings to pick from. Or grab a specialty pie like Shane's Favorite. <Link to="/menu" style={{ color: "var(--gold)" }}>See the menu →</Link></p>
          </Reveal>
          <Reveal className="pillar" delay={0.1}>
            <div className="pillar-num">02</div>
            <div className="pillar-icon">🍗</div>
            <h3 className="h-3">Wings & sandwiches</h3>
            <p>Six homemade sauces, four dry rubs, a smash burger, a Bronx meatball hoagie, a Philly cheese done right. <Link to="/sandwich-shop" style={{ color: "var(--gold)" }}>Sandwich shop →</Link></p>
          </Reveal>
          <Reveal className="pillar" delay={0.2}>
            <div className="pillar-num">03</div>
            <div className="pillar-icon">📺</div>
            <h3 className="h-3">Full sports bar</h3>
            <p>Multiple screens, craft beer on tap, every game on. Shane's MLB memorabilia on the walls. <Link to="/sports-bar" style={{ color: "var(--gold)" }}>Sports bar →</Link></p>
          </Reveal>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section reviews">
        <div className="container">
          <Reveal className="sec-head center">
            <span className="eyebrow">From the neighborhood</span>
            <h2 className="h-2">What Sarasota says about Shaner's</h2>
          </Reveal>

          <div className="reviews-grid">
            <Reveal className="review">
              <div className="stars">★★★★★</div>
              <p>"Been coming here for fifteen years. Thin crust is still the best in Sarasota and Shane still does the card trick."</p>
              <div className="reviewer">
                <div className="avatar">JM</div>
                <div className="reviewer-name">
                  <strong>Judith M.</strong>
                  <span>Gulf Gate regular</span>
                </div>
              </div>
            </Reveal>

            <Reveal className="review" delay={0.1}>
              <div className="stars">★★★★★</div>
              <p>"Wings, beer, the game on the TV. Hard to beat on a Sunday. Shane's Favorite pie is exactly that."</p>
              <div className="reviewer">
                <div className="avatar">DR</div>
                <div className="reviewer-name">
                  <strong>Dan R.</strong>
                  <span>Siesta Key</span>
                </div>
              </div>
            </Reveal>

            <Reveal className="review" delay={0.2}>
              <div className="stars">★★★★★</div>
              <p>"The Bronx meatball hoagie is unreal. Locals know to add the warm bacon to Shane's Chopped salad."</p>
              <div className="reviewer">
                <div className="avatar">MK</div>
                <div className="reviewer-name">
                  <strong>Mark K.</strong>
                  <span>Lakewood Ranch</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section className="section">
        <div className="container">
          <Reveal className="visit-card">
            <div className="visit-inner">
              <div>
                <span className="eyebrow" style={{ color: "rgba(245,237,224,0.85)", marginBottom: 24, display: "inline-block" }}>Find us</span>
                <h2 className="h-2">Thin crust pizza in Gulf Gate Village, Sarasota</h2>
                <p>Walk in, order ahead, or get it delivered. Same thin crust either way.</p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <a href="#order" className="btn btn-gold">Order Online →</a>
                  <Link to="/location" className="btn btn-ghost" style={{ borderColor: "rgba(245,237,224,0.4)", color: "var(--cream)" }}>Directions →</Link>
                </div>
              </div>

              <div className="visit-details">
                <div className="visit-detail">
                  <span className="label">Address</span>
                  <span className="value">6500 Superior Ave<br />Sarasota, FL 34231<br />Gulf Gate Village</span>
                </div>
                <div className="visit-detail">
                  <span className="label">Hours</span>
                  <span className="value">Mon to Sat, 11:30a to 9p<br />Sun, 3:30p to 9p</span>
                </div>
                <div className="visit-detail">
                  <span className="label">Phone</span>
                  <span className="value">(941) 927-2708</span>
                </div>
                <div className="visit-detail">
                  <span className="label">Delivery</span>
                  <span className="value">BiteSquad, DoorDash, GrubHub</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
