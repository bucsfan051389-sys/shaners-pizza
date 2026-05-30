import React from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal.jsx";
import Seo, { breadcrumbSchema, faqSchema } from "../components/Seo.jsx";

const FAQS = [
  { q: "Where can I get the best thin crust pizza in Sarasota?", a: "Shaner's Pizza has served thin crust pizza in Gulf Gate Village, Sarasota since 1991. Find us at 6500 Superior Ave, off Stickney Point Road. Order pickup, dine in, or get delivery through BiteSquad, DoorDash, and GrubHub." },
  { q: "Who owns Shaner's Pizza in Gulf Gate?", a: "Shaner's is owned by Shane Rawley, a former Major League Baseball pitcher who played sixteen seasons with the Mariners, Yankees, Phillies, and Twins. He opened Shaner's in Gulf Gate in 1991 and still works the dining room." },
  { q: "How long does pickup take?", a: "Most pizza orders are ready in 20 to 25 minutes. Wings, sandwiches, and salads run faster, usually 15 minutes. Call (941) 927-2708 to order ahead and we'll have it boxed when you arrive." },
  { q: "Do you deliver?", a: "We deliver through BiteSquad (our primary partner), DoorDash, and GrubHub. Use whichever you're already set up on. The menu and prices are the same across all three." },
  { q: "Is there a delivery zone?", a: "BiteSquad covers most of Sarasota proper plus Gulf Gate, Siesta Key, South Gate, and The Meadows. DoorDash and GrubHub extend further. If you're unsure, check your app or call us." },
  { q: "Can I order ahead by an hour or two?", a: "Yes. Call us and tell us when you want to pick it up. We'll time the bake so the pizza's hot when you walk in." },
  { q: "Do you take large group orders?", a: "Absolutely. Call (941) 927-2708 with the order size and timing. The earlier the heads-up, the smoother the pickup." },
];

export default function Takeout() {
  return (
    <>
      <Seo
        title="Pizza Takeout & Delivery in Sarasota Since 1991"
        description="Get Shaner's thin crust pizza, wings, and sandwiches for pickup or delivery in Sarasota. Order via phone, BiteSquad, DoorDash, or GrubHub. Ready in 20 to 25 minutes."
        path="/take-out"
        image="/img/pizza-thin-crust.jpg"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            faqSchema(FAQS),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Takeout", path: "/take-out" },
            ]),
          ],
        }}
      />

      <section className="about-hero">
        <div className="about-hero-img">
          <img src="/img/pizza-thin-crust.jpg" alt="Shaner's thin crust pizza ready for takeout" />
        </div>
        <div className="container about-hero-text">
          <span className="eyebrow"><span className="eyebrow-dot"></span> Pickup & delivery</span>
          <h1 className="h-1">Pizza takeout & delivery in Sarasota, <em className="italic-serif text-gold">from Gulf Gate.</em></h1>
          <p className="lead">
            Pickup ready in 20 to 25 minutes. Delivery through BiteSquad, DoorDash, and GrubHub. Same hot thin crust, no matter how you order.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="info-grid">
          <Reveal className="info-card span-2">
            <div className="icon">📞</div>
            <h3>Call for pickup</h3>
            <p>The fastest path. Ring (941) 927-2708, tell us what you want, we'll have it ready in 20 to 25 minutes.</p>
            <a href="tel:9419272708">Call (941) 927-2708 →</a>
          </Reveal>
          <Reveal className="info-card span-2">
            <div className="icon">🛵</div>
            <h3>BiteSquad delivery</h3>
            <p>Our primary delivery partner. Covers Gulf Gate, Siesta Key, South Gate, The Meadows, and most of Sarasota.</p>
            <a href="https://www.bitesquad.com/food/shaners-pizzeria/31057" target="_blank" rel="noopener noreferrer">Order on BiteSquad →</a>
          </Reveal>
          <Reveal className="info-card">
            <div className="icon">🚗</div>
            <h3>DoorDash</h3>
            <p>For Sarasota addresses outside the BiteSquad zone.</p>
            <a href="https://www.doordash.com" target="_blank" rel="noopener noreferrer">Open DoorDash →</a>
          </Reveal>
          <Reveal className="info-card">
            <div className="icon">🥡</div>
            <h3>GrubHub</h3>
            <p>Same menu, same prices, third-party delivery.</p>
            <a href="https://www.grubhub.com" target="_blank" rel="noopener noreferrer">Open GrubHub →</a>
          </Reveal>
        </div>
      </section>

      <section className="section pillars">
        <div className="container">
          <Reveal className="sec-head center">
            <span className="eyebrow">How takeout works</span>
            <h2 className="h-2">How Sarasota pizza takeout works</h2>
          </Reveal>

          <div className="pillar-grid">
            <Reveal className="pillar">
              <div className="pillar-num">01</div>
              <div className="pillar-icon">📋</div>
              <h3 className="h-3">Pick from the menu</h3>
              <p>Build your pizza, pick a specialty pie, add wings. Same menu and prices online as in-store.</p>
            </Reveal>
            <Reveal className="pillar" delay={0.1}>
              <div className="pillar-num">02</div>
              <div className="pillar-icon">🔥</div>
              <h3 className="h-3">We fire your order</h3>
              <p>Dough goes in the oven when you place the order. Pizza hits peak heat right when you walk in.</p>
            </Reveal>
            <Reveal className="pillar" delay={0.2}>
              <div className="pillar-num">03</div>
              <div className="pillar-icon">🥡</div>
              <h3 className="h-3">Pickup or delivery</h3>
              <p>Grab it at the counter, or have BiteSquad bring it. Either way, you eat in twenty minutes.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section faq">
        <div className="container">
          <Reveal className="sec-head center" style={{ marginBottom: 60 }}>
            <span className="eyebrow">Takeout questions</span>
            <h2 className="h-2">Quick answers.</h2>
          </Reveal>

          <div className="faq-list">
            {FAQS.map((f, i) => (
              <div className="faq-item open" key={i}>
                <div className="faq-q" style={{ cursor: "default" }}>{f.q}</div>
                <div className="faq-a" style={{ maxHeight: 400 }}>
                  <p>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container" style={{ textAlign: "center" }}>
        <div className="divider-ornament"><span>🍕</span></div>
        <h2 className="h-2" style={{ marginBottom: 24 }}>Order thin crust pizza in Sarasota</h2>
        <p style={{ color: "var(--text-muted)", maxWidth: "46ch", margin: "0 auto 36px", fontSize: 17 }}>
          Call or tap your favorite delivery app. The thin crust is waiting.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#order" className="btn btn-primary">Order Online</a>
          <a href="tel:9419272708" className="btn btn-ghost">Call (941) 927-2708</a>
        </div>
      </section>
    </>
  );
}
