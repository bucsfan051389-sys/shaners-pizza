import React, { useState } from "react";
import { Reveal } from "../components/Reveal.jsx";
import Seo, { breadcrumbSchema, faqSchema } from "../components/Seo.jsx";

const FAQS = [
  { q: "Do you take reservations?", a: "Walk-ins only. For groups of seven or more, give us a call so we can have a table ready." },
  { q: "What's the best way to order pickup?", a: "Call (941) 927-2708 directly. Tell us what you want and when you're coming. Most pickup orders run 20 to 25 minutes." },
  { q: "Do you deliver?", a: "Through BiteSquad (our preferred partner), DoorDash, and GrubHub. Order via whichever app you're already signed up on." },
  { q: "Is there parking?", a: "Free lot in Gulf Gate Village shared with neighboring shops. Easy access off Stickney Point Road." },
  { q: "Can kids meet Shane?", a: "If Shane's around, he's happy to show kids a card trick or two and talk baseball. He's in the shop most days." },
  { q: "Are you hiring?", a: "Sometimes. Ask in person or email through the contact form below and tell us what you're looking for." },
];

export default function Contact() {
  const [open, setOpen] = useState(null);

  return (
    <>
      <Seo
        title="Contact Shaner's Pizza · Gulf Gate Sarasota"
        description="Reach Shaner's Pizza in Gulf Gate Sarasota. Phone (941) 927-2708, contact form, and FAQs for hours, parking, delivery, and group orders."
        path="/contact"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            faqSchema(FAQS),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ],
        }}
      />

      <section className="container page-hero">
        <span className="eyebrow"><span className="eyebrow-dot"></span> Get in touch</span>
        <h1 className="h-1">Call ahead. Drop by. Send a note.</h1>
        <p className="lead">
          Fastest path for orders is calling (941) 927-2708. For everything else, the channels below get to a real person at Shaner's.
        </p>
      </section>

      <section className="container">
        <div className="contact-grid">
          <div>
            <span className="eyebrow">Direct lines</span>
            <h2 className="h-2" style={{ marginTop: 16 }}>Pick what fits.</h2>
            <p className="lead" style={{ color: "var(--text-muted)", marginTop: 24 }}>
              We answer the phone, we read the email, and we're behind the counter most days.
            </p>

            <div className="contact-channels">
              <a href="tel:9419272708" className="channel">
                <div className="icon">📞</div>
                <div className="channel-body">
                  <div className="label">Phone · Best for orders</div>
                  <span className="value">(941) 927-2708</span>
                  <div className="sub">Pickup orders, group orders, same-day questions</div>
                </div>
              </a>
              <a href="https://maps.google.com/?q=6500+Superior+Ave+Sarasota+FL" target="_blank" rel="noopener noreferrer" className="channel">
                <div className="icon">📍</div>
                <div className="channel-body">
                  <div className="label">In person</div>
                  <span className="value">6500 Superior Ave, Sarasota</span>
                  <div className="sub">Gulf Gate Village. Free parking. Open 7 days.</div>
                </div>
              </a>
              <a href="https://www.facebook.com/ShanersPizza/" target="_blank" rel="noopener noreferrer" className="channel">
                <div className="icon">📣</div>
                <div className="channel-body">
                  <div className="label">Facebook</div>
                  <span className="value">@ShanersPizza</span>
                  <div className="sub">Specials, gameday updates, weekly posts</div>
                </div>
              </a>
              <a href="https://www.bitesquad.com/food/shaners-pizzeria/31057" target="_blank" rel="noopener noreferrer" className="channel">
                <div className="icon">🛵</div>
                <div className="channel-body">
                  <div className="label">Delivery</div>
                  <span className="value">BiteSquad</span>
                  <div className="sub">Our preferred delivery partner</div>
                </div>
              </a>
            </div>
          </div>

          <Reveal className="contact-form">
            <h3 className="h-3">Send a message</h3>
            <p className="form-intro">For catering questions, press, feedback, or hiring inquiries.</p>

            <form onSubmit={(e) => { e.preventDefault(); alert("Thanks. We'll get back to you within 24 hours."); }}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="fname">First name</label>
                  <input id="fname" type="text" placeholder="Greg" required />
                </div>
                <div className="field">
                  <label htmlFor="lname">Last name</label>
                  <input id="lname" type="text" placeholder="Rawley" required />
                </div>
              </div>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" placeholder="you@email.com" required />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" type="tel" placeholder="(941) 000-0000" />
                </div>
              </div>
              <div className="form-row">
                <div className="field field-full">
                  <label htmlFor="topic">What's this about?</label>
                  <select id="topic" defaultValue="" required>
                    <option value="" disabled>Pick one</option>
                    <option>Large order or party</option>
                    <option>Press / media</option>
                    <option>Hiring</option>
                    <option>Feedback</option>
                    <option>Something else</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="field field-full">
                  <label htmlFor="msg">Your message</label>
                  <textarea id="msg" placeholder="Tell us what you're thinking..." required />
                </div>
              </div>
              <div className="form-submit">
                <span className="note">We reply within 24 hours, usually same-day.</span>
                <button type="submit" className="btn btn-primary">Send message →</button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="section faq">
        <div className="container">
          <Reveal className="sec-head center" style={{ marginBottom: 60 }}>
            <span className="eyebrow">Common questions</span>
            <h2 className="h-2">Quick answers.</h2>
          </Reveal>

          <div className="faq-list">
            {FAQS.map((f, i) => (
              <div className={`faq-item ${open === i ? "open" : ""}`} key={i}>
                <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
                  {f.q}
                  <span className="toggle">+</span>
                </button>
                <div className="faq-a">
                  <p>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
