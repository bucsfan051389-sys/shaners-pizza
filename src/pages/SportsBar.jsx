import React from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal.jsx";
import Seo, { breadcrumbSchema } from "../components/Seo.jsx";

export default function SportsBar() {
  return (
    <>
      <Seo
        title="Sports Bar in Gulf Gate Sarasota · Watch Every Game"
        description="Shaner's Pizza is a full sports bar in Gulf Gate Sarasota. Multiple screens, craft beer on tap, and MLB memorabilia from owner Shane Rawley's career. Call (941) 927-2708."
        path="/sports-bar"
        image="/img/sports-bar.jpg"
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Sports Bar", path: "/sports-bar" },
        ])}
      />

      <section className="about-hero">
        <div className="about-hero-img">
          <img src="/img/sports-bar.jpg" alt="Shaner's sports bar in Gulf Gate Sarasota" />
        </div>
        <div className="container about-hero-text">
          <span className="eyebrow"><span className="eyebrow-dot"></span> Full bar · Every game</span>
          <h1 className="h-1">A sports bar in Gulf Gate, <em className="italic-serif text-gold">Sarasota.</em></h1>
          <p className="lead">
            Multiple screens, a full bar, and MLB memorabilia lining the walls. Pull up a stool. Order a Shane's Favorite. Catch the game.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="story">
          <Reveal className="story-img">
            <img src="/img/beer-tap.jpg" alt="Craft beer taps at Shaner's Pizza" loading="lazy" />
          </Reveal>
          <Reveal className="story-text">
            <span className="eyebrow">The room</span>
            <h2 className="h-2">A neighborhood sports bar in Sarasota</h2>
            <p>
              Right inside Gulf Gate Village, Shaner's combines live sports with the best thin crust pizza in Sarasota. Multiple screens broadcast the games. The bar is fully stocked.
            </p>
            <p>
              The walls tell Shane Rawley's story. Twelve major league seasons across the Mariners, Yankees, Phillies, and Twins. A 1986 All-Star selection. Memorabilia from a sixteen-year pro career, mounted where you can see it from the booth.
            </p>
            <div className="story-quote">
              <p>"Pizza, wings, a cold beer, a game on the wall. That's what this place is. Always has been."</p>
              <cite>Shane Rawley, Owner</cite>
            </div>
            <a href="#order" className="btn btn-primary">Order ahead before the game</a>
          </Reveal>
        </div>
      </section>

      <section className="section pillars">
        <div className="container">
          <Reveal className="sec-head center">
            <span className="eyebrow">What we pour</span>
            <h2 className="h-2">Beer, cocktails & wine</h2>
          </Reveal>

          <div className="pillar-grid">
            <Reveal className="pillar">
              <div className="pillar-num">01</div>
              <div className="pillar-icon">🍺</div>
              <h3 className="h-3">Craft beer on tap</h3>
              <p>Local Sarasota brews rotating, plus the classics. Ask the bartender what's fresh on the lines this week.</p>
            </Reveal>
            <Reveal className="pillar" delay={0.1}>
              <div className="pillar-num">02</div>
              <div className="pillar-icon">🥃</div>
              <h3 className="h-3">Full bar</h3>
              <p>House cocktails, top-shelf pours, classics made right. We're not chasing trends. We're pouring drinks.</p>
            </Reveal>
            <Reveal className="pillar" delay={0.2}>
              <div className="pillar-num">03</div>
              <div className="pillar-icon">🍷</div>
              <h3 className="h-3">Wine list</h3>
              <p>A short, curated wine list built for pizza and pasta. Reds, whites, a bubbly option, by the glass or the bottle.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="story" style={{ gridTemplateColumns: "1.1fr 1fr" }}>
          <Reveal className="story-text">
            <span className="eyebrow">Game day</span>
            <h2 className="h-2">Every game, every season at Shaner's</h2>
            <p>
              Football season runs the room on Sunday and Monday nights. Baseball plays through summer. Basketball, hockey, college, pro, every screen, every game.
            </p>
            <p>
              Coming in for a big game? Call ahead to lock down a table. Bringing a group? We can pull tables together. We don't take formal reservations, but we'll do what we can.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="tel:9419272708" className="btn btn-primary">Call (941) 927-2708</a>
              <Link to="/menu" className="btn btn-ghost btn-arrow">See the menu</Link>
            </div>
          </Reveal>

          <Reveal className="story-img">
            <img src="/img/interior.jpg" alt="Shaner's Pizza dining room and sports bar in Gulf Gate" loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className="section container" style={{ textAlign: "center" }}>
        <div className="divider-ornament"><span>📺</span></div>
        <h2 className="h-2" style={{ marginBottom: 24 }}>See you at the bar.</h2>
        <p style={{ color: "var(--text-muted)", maxWidth: "46ch", margin: "0 auto 36px", fontSize: 17 }}>
          6500 Superior Ave, Gulf Gate Village. Open Monday through Saturday from 11:30 a.m.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/location" className="btn btn-primary">Directions</Link>
          <a href="tel:9419272708" className="btn btn-ghost">Call ahead</a>
        </div>
      </section>
    </>
  );
}
