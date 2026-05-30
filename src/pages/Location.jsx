import React from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal.jsx";
import Seo, { breadcrumbSchema } from "../components/Seo.jsx";

const ZONES = [
  ["Gulf Gate", "Walk-in"],
  ["South Gate", "10 to 15 min"],
  ["Siesta Key", "15 to 20 min"],
  ["Sarasota downtown", "15 to 20 min"],
  ["The Meadows", "20 to 25 min"],
  ["Palmer Ranch", "15 to 20 min"],
  ["Osprey", "20 to 25 min"],
  ["Lakewood Ranch", "30 to 40 min"],
];

export default function Location() {
  return (
    <>
      <Seo
        title="Visit Shaner's · 6500 Superior Ave, Gulf Gate Sarasota"
        description="Shaner's Pizza is at 6500 Superior Avenue in Gulf Gate Village, Sarasota FL 34231. Open Monday to Saturday 11:30am to 9pm, Sunday 3:30pm to 9pm. Free parking."
        path="/location"
        image="/img/interior.jpg"
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Visit", path: "/location" },
        ])}
      />

      <section className="container page-hero">
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 60, alignItems: "end" }}>
          <div>
            <span className="eyebrow"><span className="eyebrow-dot"></span> Visit · Gulf Gate Village</span>
            <h1 className="h-1">Shaner's Pizza in Gulf Gate, Sarasota: <em className="italic-serif text-gold">6500 Superior Avenue.</em></h1>
            <p className="lead">Gulf Gate Village, just off Stickney Point Road. Plenty of parking. We've been here longer than most.</p>
          </div>
          <Reveal style={{ borderRadius: 24, overflow: "hidden", aspectRatio: "5/4" }}>
            <img src="/img/interior.jpg" alt="Shaner's Pizza dining room interior" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Reveal>
        </div>
      </section>

      <section className="container">
        <div className="info-grid">
          <div className="info-card span-2">
            <div className="icon">📍</div>
            <h3>Address</h3>
            <p>6500 Superior Avenue<br />Sarasota, FL 34231<br />Gulf Gate Village, just off Stickney Point.</p>
            <a href="https://maps.google.com/?q=6500+Superior+Ave+Sarasota+FL+34231" target="_blank" rel="noopener noreferrer">Get directions →</a>
          </div>
          <div className="info-card span-2">
            <div className="icon">🕒</div>
            <h3>Hours · Open 7 days</h3>
            <ul className="hours-list">
              <li><strong>Mon to Sat</strong> <span>11:30 a.m. to 9 p.m.</span></li>
              <li className="today"><strong>Sunday</strong> <span>3:30 p.m. to 9 p.m.</span></li>
            </ul>
          </div>
          <div className="info-card">
            <div className="icon">📞</div>
            <h3>Phone</h3>
            <p>(941) 927-2708<br />Call to order pickup or ask anything.</p>
          </div>
          <div className="info-card">
            <div className="icon">🚗</div>
            <h3>Parking</h3>
            <p>Free lot in Gulf Gate Village. Easy in and out, never a wait.</p>
          </div>
          <div className="info-card">
            <div className="icon">📺</div>
            <h3>Sports bar</h3>
            <p>Multiple screens, full bar, every game.</p>
            <Link to="/sports-bar">More on the sports bar →</Link>
          </div>
          <div className="info-card">
            <div className="icon">🛵</div>
            <h3>Delivery</h3>
            <p>BiteSquad, DoorDash, GrubHub deliver our full menu. Pickup runs 20 to 25 min.</p>
          </div>
        </div>
      </section>

      <section className="container">
        <Reveal className="map-section">
          <div className="map-overlay">
            <span className="eyebrow" style={{ marginBottom: 14, display: "inline-block" }}>Visit</span>
            <h4>Shaner's Pizzeria</h4>
            <p className="addr">6500 Superior Ave<br />Sarasota, FL 34231<br /><br />Gulf Gate Village, off Stickney Point Road. Free parking in the lot.</p>
            <a href="https://maps.google.com/?q=6500+Superior+Ave+Sarasota+FL" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "12px 22px", fontSize: 13 }}>
              Open in Maps →
            </a>
          </div>
          <iframe
            title="Shaner's Pizzeria Gulf Gate Sarasota"
            src="https://maps.google.com/maps?q=6500%20Superior%20Ave%20Sarasota%20FL%2034231&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
      </section>

      <section className="section container">
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 60, alignItems: "start" }}>
          <Reveal>
            <span className="eyebrow">Delivery zones</span>
            <h2 className="h-2" style={{ margin: "16px 0 24px" }}>Pickup or delivery anywhere in Sarasota.</h2>
            <p style={{ color: "var(--text-muted)", fontSize: 17, lineHeight: 1.7, marginBottom: 24 }}>
              BiteSquad covers most of Sarasota. DoorDash and GrubHub extend further. Driving in for pickup? Drive times below are from your neighborhood to us.
            </p>
            <a href="#order" className="btn btn-primary">Order delivery</a>

            <div className="zones-list">
              {ZONES.map(([n, t]) => (
                <div className="zone" key={n}>
                  <span className="zone-dot"></span>
                  <span className="zone-name">{n}</span>
                  <span className="zone-time">{t}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div style={{ borderRadius: 24, overflow: "hidden", aspectRatio: "3/4" }}>
              <img src="/img/pizza-thin-crust.jpg" alt="Thin crust pizza" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(0.4) brightness(0.85)" }} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section container">
        <Reveal className="sec-head center">
          <span className="eyebrow">#shanerssarasota</span>
          <h2 className="h-2">Shop life.</h2>
        </Reveal>
        <div className="gallery">
          <img src="/img/pizza-margarita.jpg" alt="Margarita pizza" />
          <img src="/img/wings.jpg" alt="Wings with sauces" />
          <img src="/img/sandwich-burger.jpg" alt="Smash burger" />
          <img src="/img/sports-bar.jpg" alt="Sports bar interior" />
        </div>
      </section>
    </>
  );
}
