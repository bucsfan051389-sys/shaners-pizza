import React from "react";
import { Link, useParams } from "react-router-dom";
import { Reveal } from "../components/Reveal.jsx";
import Seo, { citySchema, breadcrumbSchema } from "../components/Seo.jsx";

const CITIES = {
  "sarasota": {
    name: "Sarasota",
    sub: "Citywide pickup & delivery",
    headline: "Thin crust pizza delivery in Sarasota, FL.",
    blurb: "Order Shaner's thin crust pizza, wings, and hoagies from anywhere in Sarasota. Pickup at Gulf Gate, delivery through BiteSquad, DoorDash, and GrubHub.",
    drive: "Pickup 15 min, delivery 20 to 35",
    radius: "Citywide",
    minOrder: "$15",
    neighborhoods: ["Downtown", "Indian Beach", "Sapphire Shores", "Arlington Park", "Bay Haven", "Sarasota Square"],
    landmarks: ["Pickup at 6500 Superior Ave", "Drop-off across downtown Sarasota", "Delivery via BiteSquad in 30 min"],
  },
  "gulf-gate": {
    name: "Gulf Gate",
    sub: "Our home neighborhood",
    headline: "Thin crust pizza in Gulf Gate, Sarasota.",
    blurb: "Shaner's has been the pizza place in Gulf Gate Village since 1991. Order pickup or walk over. We're at 6500 Superior Ave, off Stickney Point Road.",
    drive: "Walk or 5 min drive",
    radius: "Inside Gulf Gate",
    minOrder: "$15",
    neighborhoods: ["Gulf Gate Village", "Gulf Gate residential", "Phillippi Estates", "Phillippi Park"],
    landmarks: ["Walk over from Gulf Gate library", "Across from Detwiler's market area", "Right off Stickney Point"],
  },
  "siesta-key": {
    name: "Siesta Key",
    sub: "Over the bridge · 15 to 20 min",
    headline: "Thin crust pizza delivery to Siesta Key.",
    blurb: "We deliver Shaner's thin crust pizza to your Siesta Key rental, condo, or beach house. Order ahead by 30 minutes for the smoothest dropoff.",
    drive: "15 to 20 min",
    radius: "Standard delivery",
    minOrder: "$25",
    neighborhoods: ["Siesta Village", "Crescent Beach", "Turtle Beach", "Point of Rocks", "Midnight Pass"],
    landmarks: ["Delivery to Siesta Key rentals", "Crescent Arms condos", "Beach Road residences"],
  },
  "lakewood-ranch": {
    name: "Lakewood Ranch",
    sub: "East · 30 to 40 min",
    headline: "Thin crust pizza delivery to Lakewood Ranch.",
    blurb: "We deliver to Lakewood Ranch through BiteSquad and DoorDash. Allow 30 to 40 minutes from order to door. Pickup at Gulf Gate is the faster path if you're already nearby.",
    drive: "30 to 40 min",
    radius: "Extended delivery",
    minOrder: "$30",
    neighborhoods: ["Lakewood Ranch Main Street", "Country Club", "Greenbrook", "Heritage Harbour"],
    landmarks: ["Drop to Main Street LWR", "Premier Sports Campus area", "UTC adjacent zones"],
  },
  "palmer-ranch": {
    name: "Palmer Ranch",
    sub: "South · 15 to 20 min",
    headline: "Thin crust pizza delivery to Palmer Ranch.",
    blurb: "Palmer Ranch is one of our most-delivered zones. BiteSquad and DoorDash both run regularly. Pickup at Gulf Gate runs you about fifteen minutes each way.",
    drive: "15 to 20 min",
    radius: "Standard delivery",
    minOrder: "$25",
    neighborhoods: ["Prestancia", "Stoneybrook", "Sandhill Preserve", "Esplanade"],
    landmarks: ["TPC Prestancia area", "Off Honore Avenue", "Legacy Trail adjacent"],
  },
  "osprey": {
    name: "Osprey",
    sub: "South · 20 to 25 min",
    headline: "Thin crust pizza delivery to Osprey.",
    blurb: "We deliver to Osprey through BiteSquad and DoorDash. About 20 to 25 minutes from oven to door. Pickup at Shaner's takes the same time the other direction.",
    drive: "20 to 25 min",
    radius: "Extended delivery",
    minOrder: "$25",
    neighborhoods: ["Osprey village", "Bay Street", "Casey Key adjacent", "Old Osprey"],
    landmarks: ["Drop to Bay Street area", "Casey Key crossing", "Historic Osprey core"],
  },
  "south-gate": {
    name: "South Gate",
    sub: "Adjacent · 10 min",
    headline: "Thin crust pizza delivery to South Gate.",
    blurb: "South Gate is our next-door neighborhood. Quick delivery, quicker pickup. Most South Gate orders are at your door inside half an hour.",
    drive: "10 min",
    radius: "Inner delivery",
    minOrder: "$15",
    neighborhoods: ["South Gate residential", "Phillippi Estates", "Forest Lakes", "Sarasota Springs"],
    landmarks: ["South Gate Shopping Center adjacent", "Phillippi Creek Park area", "Sarasota Square Mall"],
  },
  "the-meadows": {
    name: "The Meadows",
    sub: "North · 20 to 25 min",
    headline: "Thin crust pizza delivery to The Meadows.",
    blurb: "We deliver to The Meadows through BiteSquad. Allow 20 to 25 minutes. Pickup at Gulf Gate is open seven days a week if you're driving through.",
    drive: "20 to 25 min",
    radius: "Extended delivery",
    minOrder: "$25",
    neighborhoods: ["Heronmere", "Tanglewood", "Winslow Beacon", "Sheffield Greene"],
    landmarks: ["The Meadows Country Club area", "Honore corridor", "Off Fruitville Road"],
  },
};

export default function CityPage() {
  const { slug } = useParams();
  const city = CITIES[slug];

  if (!city) {
    return (
      <section className="container page-hero">
        <h1 className="h-1">That neighborhood isn't on our zone list.</h1>
        <p className="lead">Try another from the menu, or call us at (941) 927-2708.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 24 }}>Back home</Link>
      </section>
    );
  }

  return (
    <>
      <Seo
        title={`Thin Crust Pizza Delivery to ${city.name}, FL`}
        description={`Order Shaner's thin crust pizza, wings, and hoagies for delivery to ${city.name}. ${city.drive}. ${city.blurb.slice(0, 100)}`}
        path={`/${slug}`}
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            citySchema(city),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Delivery Areas", path: "/" },
              { name: city.name, path: `/${slug}` },
            ]),
          ],
        }}
      />
      <section className="container page-hero">
        <div className="city-hero">
          <Reveal>
            <span className="eyebrow"><span className="eyebrow-dot"></span> Delivery · {city.sub}</span>
            <h1 className="h-1">{city.headline}</h1>
            <p className="lead" style={{ marginTop: 24 }}>{city.blurb}</p>

            <div className="city-stats">
              <div className="city-stat">
                <div className="num">{city.drive}</div>
                <div className="label">Time to you</div>
              </div>
              <div className="city-stat">
                <div className="num">{city.radius}</div>
                <div className="label">Zone</div>
              </div>
              <div className="city-stat">
                <div className="num">{city.minOrder}</div>
                <div className="label">Min. order</div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#order" className="btn btn-primary">Order to {city.name}</a>
              <a href="tel:9419272708" className="btn btn-ghost">Call (941) 927-2708</a>
            </div>
          </Reveal>

          <Reveal className="city-hero-img">
            <img src="/img/pizza-hero.jpg" alt={`Pizza delivery to ${city.name} from Shaner's Gulf Gate`} />
          </Reveal>
        </div>
      </section>

      <section className="section container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
          <Reveal>
            <span className="eyebrow">Neighborhoods we deliver</span>
            <h2 className="h-2" style={{ margin: "16px 0 28px" }}>Inside {city.name}.</h2>
            <ul style={{ listStyle: "none" }}>
              {city.neighborhoods.map((n) => (
                <li key={n} style={{ padding: "16px 0", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--gold)" }}></span>
                  <span style={{ color: "var(--cream)", fontSize: 16, fontWeight: 500 }}>{n}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <span className="eyebrow">Drop spots</span>
            <h2 className="h-2" style={{ margin: "16px 0 28px" }}>Common drops in {city.name}.</h2>
            <ul style={{ listStyle: "none" }}>
              {city.landmarks.map((l) => (
                <li key={l} style={{ padding: "16px 0", borderBottom: "1px solid var(--border)", color: "var(--text-muted)", fontSize: 15, lineHeight: 1.6 }}>
                  {l}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section pillars">
        <div className="container">
          <Reveal className="sec-head center">
            <span className="eyebrow">Most-ordered to {city.name}</span>
            <h2 className="h-2">What your neighbors keep ordering.</h2>
          </Reveal>

          <div className="pies-grid">
            {[
              { img: "/img/pizza-shanes-favorite.jpg", name: "Shane's Favorite", price: "$18-22", tag: "Most ordered" },
              { img: "/img/wings.jpg", name: "12 Wings", price: "$20", tag: "House sauce or rub" },
              { img: "/img/sandwich-meatball.jpg", name: "Bronx Meatball Hoagie", price: "$14", tag: "Hoagie classic" },
            ].map((p) => (
              <div className="pie-card" key={p.name}>
                <div className="pie-img">
                  <img src={p.img} alt={`${p.name} delivered to ${city.name}`} loading="lazy" />
                  <div className="pie-price">{p.price}</div>
                </div>
                <div className="pie-body">
                  <div className="pie-tag">{p.tag}</div>
                  <h3 className="h-3">{p.name}</h3>
                  <p>Delivered to {city.name} hot, packed for the road.</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 56 }}>
            <Link to="/menu" className="btn btn-ghost btn-arrow">See the full menu</Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">Other delivery zones</span>
            <h2 className="h-2">We also deliver to.</h2>
          </div>
        </Reveal>

        <div className="cities-grid">
          {Object.entries(CITIES)
            .filter(([s]) => s !== slug)
            .map(([s, c]) => (
              <Link to={`/${s}`} className="city-card" key={s}>
                <div className="name">{c.name}</div>
                <div className="meta">{c.drive}</div>
                <span className="arrow">→</span>
              </Link>
            ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="visit-card">
            <div className="visit-inner">
              <div>
                <span className="eyebrow" style={{ color: "rgba(245,237,224,0.85)", marginBottom: 24, display: "inline-block" }}>Order now</span>
                <h2 className="h-2">Ready in {city.name}?</h2>
                <p>From Gulf Gate to your door. {city.drive}.</p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <a href="#order" className="btn btn-gold">Order Online →</a>
                  <a href="tel:9419272708" className="btn btn-ghost" style={{ borderColor: "rgba(245,237,224,0.4)", color: "var(--cream)" }}>Call (941) 927-2708</a>
                </div>
              </div>
              <div className="visit-details">
                <div className="visit-detail"><span className="label">From</span><span className="value">6500 Superior Ave<br />Gulf Gate, Sarasota</span></div>
                <div className="visit-detail"><span className="label">To</span><span className="value">{city.name}<br />{city.sub}</span></div>
                <div className="visit-detail"><span className="label">Time</span><span className="value">{city.drive}</span></div>
                <div className="visit-detail"><span className="label">Min order</span><span className="value">{city.minOrder}</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
