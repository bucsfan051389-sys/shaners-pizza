import React from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal.jsx";
import Seo, { breadcrumbSchema } from "../components/Seo.jsx";

const SANDWICHES = [
  { img: "/img/sandwich-burger.jpg", name: "Smash Burger", price: "$13", desc: "Lettuce, onion, tomato, pickle, cheese, special bourbon bacon jam on a brioche bun." },
  { img: "/img/sandwich-meatball.jpg", name: "Bronx Meatball Hoagie", price: "$14", desc: "Meatballs, parmesan, Shane's sauce, Amoroso hoagie roll." },
  { img: "/img/sandwich-philly.jpg", name: "Philly Cheese Sandwich", price: "$14", desc: "Shaved beef, white onion, white American cheese, Amoroso hoagie roll." },
  { img: "/img/sandwich-chicken.jpg", name: "Chicken Parmesan Sandwich", price: "$14", desc: "Panko breaded chicken breast, Shane's sauce on a brioche bun." },
];

export default function SandwichShop() {
  return (
    <>
      <Seo
        title="Sandwich Shop in Sarasota · Hoagies & Burgers"
        description="Shaner's Sandwich Shop in Gulf Gate Sarasota serves smash burgers, Bronx meatball hoagies, Philly cheese, and chicken parmesan. All sandwiches with fries or onion rings."
        path="/sandwich-shop"
        image="/img/sandwich-meatball.jpg"
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Sandwich Shop", path: "/sandwich-shop" },
        ])}
      />

      <section className="about-hero">
        <div className="about-hero-img">
          <img src="/img/sandwich-philly.jpg" alt="Philly cheese sandwich at Shaner's" />
        </div>
        <div className="container about-hero-text">
          <span className="eyebrow"><span className="eyebrow-dot"></span> Sandwich shop · Amoroso rolls</span>
          <h1 className="h-1">Hoagies & burgers in Gulf Gate, <em className="italic-serif text-gold">Sarasota.</em></h1>
          <p className="lead">
            We're known for the pizza, but the sandwiches keep regulars coming back. Hoagies on Amoroso rolls from Philly, smash burgers on brioche, all served with fries or onion rings.
          </p>
        </div>
      </section>

      <section className="section container">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">The lineup</span>
            <h2 className="h-2">Hoagies & burgers in Sarasota</h2>
          </div>
          <p className="text-muted" style={{ maxWidth: "38ch" }}>
            Every sandwich is built to order. Bread, protein, fresh toppings, sauce, then it goes out. Comes with fries or onion rings, your choice.
          </p>
        </Reveal>

        <div className="pizza-grid">
          {SANDWICHES.map((s) => (
            <div className="pizza-item" key={s.name}>
              <div className="pizza-item-img">
                <img src={s.img} alt={`${s.name} at Shaner's Pizza`} loading="lazy" />
              </div>
              <div className="pizza-item-body">
                <div className="pizza-item-head">
                  <h3>{s.name}</h3>
                  <div className="pizza-item-price">{s.price}</div>
                </div>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 56 }}>
          <Link to="/menu#sandwiches" className="btn btn-ghost btn-arrow">See all seven sandwiches</Link>
        </div>
      </section>

      <section className="section pillars">
        <div className="container">
          <Reveal className="sec-head center">
            <span className="eyebrow">Why Shaner's sandwiches</span>
            <h2 className="h-2">The same care that built the pizza.</h2>
          </Reveal>

          <div className="pillar-grid">
            <Reveal className="pillar">
              <div className="pillar-num">01</div>
              <div className="pillar-icon">🥖</div>
              <h3 className="h-3">Real bread</h3>
              <p>Hoagies on Amoroso rolls shipped from Philadelphia. Burgers on toasted brioche. Bread matters.</p>
            </Reveal>
            <Reveal className="pillar" delay={0.1}>
              <div className="pillar-num">02</div>
              <div className="pillar-icon">🥩</div>
              <h3 className="h-3">Real meat</h3>
              <p>Shaved beef for the Philly, panko-breaded chicken for the parm, meatballs simmered in Shane's sauce.</p>
            </Reveal>
            <Reveal className="pillar" delay={0.2}>
              <div className="pillar-num">03</div>
              <div className="pillar-icon">🍟</div>
              <h3 className="h-3">Sides included</h3>
              <p>French fries or onion rings come with every sandwich. No upcharge. No questions.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="story">
          <Reveal className="story-img">
            <img src="/img/sandwich-burger.jpg" alt="Smash burger with bourbon bacon jam" loading="lazy" />
          </Reveal>
          <Reveal className="story-text">
            <span className="eyebrow">A note on the smash burger</span>
            <h2 className="h-2">That bourbon bacon jam is the difference.</h2>
            <p>
              The smash burger comes loaded: lettuce, onion, tomato, pickle, cheese, and our special bourbon bacon jam on a brioche bun. Add cheese for $1.25 or extra bacon for $1.50.
            </p>
            <p>
              The bacon jam is made in-house. It's sweet, smoky, slow-cooked. It's the thing people remember.
            </p>
            <a href="#order" className="btn btn-primary">Order one to go</a>
          </Reveal>
        </div>
      </section>

      <section className="section container" style={{ textAlign: "center" }}>
        <div className="divider-ornament"><span>🥪</span></div>
        <h2 className="h-2" style={{ marginBottom: 24 }}>Lunch sorted.</h2>
        <p style={{ color: "var(--text-muted)", maxWidth: "46ch", margin: "0 auto 36px", fontSize: 17 }}>
          Pickup ready in 15 minutes. Delivery via BiteSquad, DoorDash, GrubHub.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#order" className="btn btn-primary">Order Online</a>
          <a href="tel:9419272708" className="btn btn-ghost">Call (941) 927-2708</a>
        </div>
      </section>
    </>
  );
}
