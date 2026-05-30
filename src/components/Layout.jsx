import React, { useState, useEffect, useCallback } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { restaurantSchema, BIZ } from "./Seo.jsx";
import OrderModal from "./OrderModal.jsx";

const CITIES = [
  { slug: "sarasota", name: "Sarasota" },
  { slug: "gulf-gate", name: "Gulf Gate" },
  { slug: "siesta-key", name: "Siesta Key" },
  { slug: "lakewood-ranch", name: "Lakewood Ranch" },
  { slug: "palmer-ranch", name: "Palmer Ranch" },
  { slug: "osprey", name: "Osprey" },
  { slug: "south-gate", name: "South Gate" },
  { slug: "the-meadows", name: "The Meadows" },
];

export default function Layout({ children }) {
  const [mopen, setMopen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMopen(false);
    setOrderOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  const onOrder = useCallback((e) => {
    if (e) e.preventDefault();
    setOrderOpen(true);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      const t = e.target.closest('a[href="#order"]');
      if (t) {
        e.preventDefault();
        setOrderOpen(true);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(restaurantSchema())}
        </script>
      </Helmet>

      <div className="topbar">
        <div className="topbar-inner">
          <div className="topbar-left">
            <span className="topbar-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              6500 Superior Ave, Gulf Gate
            </span>
            <span className="topbar-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Mon to Sat, 11:30a to 9p
            </span>
          </div>
          <div className="topbar-right">
            <span className="topbar-status">Open 7 days a week since 1991</span>
            <a href="tel:9419272708" className="topbar-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              (941) 927-2708
            </a>
          </div>
        </div>
      </div>

      <nav className="nav">
        <div className="nav-inner">
          <Link to="/" className="brand">
            <span className="brand-mark"></span>
            Shaner's
            <span className="brand-loc">Est. 1991</span>
          </Link>

          <ul className="nav-links">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/menu">Menu</NavLink></li>
            <li><NavLink to="/sports-bar">Sports Bar</NavLink></li>
            <li><NavLink to="/sandwich-shop">Sandwiches</NavLink></li>
            <li>
              <span className="nav-dd-trigger" tabIndex={0}>More</span>
              <ul className="nav-dd">
                <li><Link to="/take-out">Takeout & Delivery<span className="sub">Pickup, BiteSquad, GrubHub</span></Link></li>
                <li><Link to="/about">About Shaner's<span className="sub">Shane Rawley & 30+ years</span></Link></li>
                <li><Link to="/location">Visit Us<span className="sub">Gulf Gate Village hours & map</span></Link></li>
                <li><Link to="/contact">Contact<span className="sub">Phone, email, get in touch</span></Link></li>
              </ul>
            </li>
            <li>
              <span className="nav-dd-trigger" tabIndex={0}>Delivery Areas</span>
              <ul className="nav-dd">
                {CITIES.map((c) => (
                  <li key={c.slug}>
                    <Link to={`/${c.slug}`}>
                      {c.name}
                      <span className="sub">Pickup & delivery</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>

          <button className="nav-cta" onClick={onOrder}>Order Online →</button>

          <button className="nav-burger" aria-label="Menu" onClick={() => setMopen(true)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      <div className={`mmenu ${mopen ? "open" : ""}`}>
        <button className="mmenu-close" onClick={() => setMopen(false)} aria-label="Close">✕</button>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/menu">Menu</Link></li>
          <li><Link to="/sports-bar">Sports Bar</Link></li>
          <li><Link to="/sandwich-shop">Sandwich Shop</Link></li>
          <li><Link to="/take-out">Takeout</Link></li>
          <li><Link to="/about">About Shaner's</Link></li>
          <li><Link to="/location">Visit Us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 16 }}>
          Delivery areas
        </p>
        <ul>
          {CITIES.map((c) => (
            <li key={c.slug}><Link to={`/${c.slug}`} className="sub-item">{c.name}</Link></li>
          ))}
        </ul>
        <button onClick={onOrder} className="btn btn-primary" style={{ marginTop: 24, justifyContent: "center", width: "100%" }}>
          Order Online
        </button>
      </div>

      <main>{children}</main>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 20 }}>
              <span className="brand-mark"></span>
              Shaner's
            </div>
            <p>Sarasota's favorite thin crust pizza since 1991. Owned and operated by former MLB pitcher Shane Rawley in Gulf Gate Village.</p>
            <p style={{ marginTop: 16 }}>
              <strong style={{ color: "var(--cream)" }}>6500 Superior Ave</strong><br />
              Sarasota, FL 34231<br />
              <a href="tel:9419272708" style={{ color: "var(--gold)" }}>(941) 927-2708</a>
            </p>
            <div className="socials" style={{ marginTop: 24 }}>
              <a href="https://www.facebook.com/ShanersPizza/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">FB</a>
              <a href="https://www.google.com/maps/search/?api=1&query=Shaner's+Pizzeria+Sarasota" target="_blank" rel="noopener noreferrer" aria-label="Google">G</a>
              <a href="https://www.bitesquad.com/food/shaners-pizzeria/31057" target="_blank" rel="noopener noreferrer" aria-label="BiteSquad">BS</a>
            </div>
          </div>
          <div>
            <h5>Eat</h5>
            <ul>
              <li><Link to="/menu">Full menu</Link></li>
              <li><a href="#order">Order online</a></li>
              <li><Link to="/take-out">Takeout</Link></li>
              <li><Link to="/sandwich-shop">Sandwich shop</Link></li>
            </ul>
          </div>
          <div>
            <h5>Visit</h5>
            <ul>
              <li><Link to="/sports-bar">Sports bar</Link></li>
              <li><Link to="/location">Hours & directions</Link></li>
              <li><Link to="/about">About Shane</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h5>Delivery to</h5>
            <ul>
              {CITIES.slice(0, 5).map((c) => (
                <li key={c.slug}><Link to={`/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h5>The Bullpen</h5>
            <p>Specials, new sauces, gameday updates. No spam, just pizza.</p>
            <form
              className="footer-newsletter"
              onSubmit={(e) => { e.preventDefault(); alert("Welcome to The Bullpen."); }}
            >
              <input type="email" placeholder="your email" required />
              <button type="submit">Join</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Shaner's Pizzeria · Gulf Gate, Sarasota · Open since 1991</p>
          <p style={{ fontSize: 11 }}>Privacy · Terms · Site by Bloomerang Solutions</p>
        </div>
      </footer>

      <OrderModal open={orderOpen} onClose={() => setOrderOpen(false)} />
    </>
  );
}
