import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Seo, { breadcrumbSchema, menuSchema } from "../components/Seo.jsx";

const SECTIONS = [
  { id: "pizza", name: "Pizza" },
  { id: "specialty", name: "Specialty pies" },
  { id: "wings", name: "Wings" },
  { id: "sandwiches", name: "Sandwiches" },
  { id: "salads", name: "Salads" },
  { id: "dinners", name: "Dinners" },
  { id: "appetizers", name: "Appetizers" },
  { id: "sides", name: "Sides" },
];

const SPECIALTY = [
  {
    img: "/img/pizza-margarita.jpg",
    name: "Margarita",
    price: "$18 / $20 / $22",
    desc: "Olive oil, tomato, fresh basil, mozzarella, parmesan, romano.",
    tags: [{ k: "veg", v: "Veg" }, { v: "House classic" }],
  },
  {
    img: "/img/pizza-shanes-favorite.jpg",
    name: "Shane's Favorite",
    price: "$18 / $20 / $22",
    desc: "Pepperoni, sausage, red onions, mushrooms.",
    tags: [{ v: "From the owner" }],
  },
  {
    img: "/img/pizza-veggie.jpg",
    name: "Veggie Lovers",
    price: "$18 / $20 / $22",
    desc: "Red onions, black olives, mushrooms, green peppers.",
    tags: [{ k: "veg", v: "Veg" }],
  },
  {
    img: "/img/pizza-meat-lovers.jpg",
    name: "Meat Lovers",
    price: "$20 / $22 / $24",
    desc: "Pepperoni, sausage, ham, ground beef.",
    tags: [{ v: "Heaviest" }],
  },
  {
    img: "/img/pizza-supreme.jpg",
    name: "Supreme",
    price: "$21 / $23 / $25",
    desc: "Pepperoni, sausage, ham, red onions, mushrooms, green peppers, olive oil, tomato, fresh basil, mozzarella, parmesan, romano.",
    tags: [{ v: "Everything" }],
  },
];

const SANDWICHES = [
  { name: "Smash Burger", price: "$13", desc: "Lettuce, onion, tomato, pickle, cheese, special bourbon bacon jam on brioche bun. Add cheese +$1.25, add bacon +$1.50." },
  { name: "Grilled Chicken Sandwich", price: "$14", desc: "Lettuce, tomato, pickle, onion on a brioche bun." },
  { name: "Bronx Meatball Hoagie", price: "$14", desc: "Meatballs, parmesan cheese, Shane's sauce, Amoroso hoagie roll." },
  { name: "Sausage Hoagie", price: "$14", desc: "Sausage, green pepper, onion, parmesan cheese, Amoroso hoagie roll." },
  { name: "Chicken Parmesan Sandwich", price: "$14", desc: "Panko breaded chicken breast, Shane's sauce on brioche bun." },
  { name: "Philly Cheese Sandwich", price: "$14", desc: "Shaved beef, white onion, white American cheese, Amoroso hoagie roll." },
  { name: "Chicken Philly Sandwich", price: "$14", desc: "Chicken, white onion, white American cheese, Amoroso hoagie roll." },
];

const SALADS = [
  { name: "House", price: "$7 / $11", desc: "Mixed greens, cucumber, tomato, red onion, mandarin oranges, croutons, choice of dressing." },
  { name: "Caesar", price: "$8 / $12", desc: "Romaine, parmesan & romano cheese, croutons, Caesar dressing." },
  { name: "Arugula Pecan Pear", price: "$10 / $14", desc: "Arugula, spinach, romaine, iceberg, pear slices, tomato, black olives, red onion, cucumber, feta, glazed pecans, lime vinaigrette." },
  { name: "Mixed Fruit Salad", price: "Ask", desc: "Mixed greens, cucumber, tomato, red onion, mandarin oranges, pears, mixed berries." },
  { name: "Shane's Chopped", price: "$13 / $16", desc: "Mixed greens, cucumber, tomato, red onion, black olive, salami, ham, egg, Italian dressing, romano cheese, warm bacon." },
  { name: "Greek", price: "$12 / $16", desc: "Mixed greens, cucumber, tomato, red onion, beets, black olives, kalamata olives, pepperoncini, feta cheese, Greek dressing." },
  { name: "Antipasto", price: "$12 / $16", desc: "Mixed greens, cucumber, tomato, red onion, black olives, banana peppers, capicola, salami, provolone cheese, fresh mozzarella, Italian dressing." },
];

const DINNERS = [
  { name: "Stuffed Cheese Shells", price: "$20", desc: "Stuffed shells, Shane's sauce, parmesan." },
  { name: "Pasta & Meatballs or Sausage", price: "$20", desc: "Shane's sauce with meatballs and parmesan, or sausage." },
  { name: "Chicken Parmesan", price: "$20", desc: "Panko breaded chicken breast, Shane's sauce, parmesan." },
  { name: "Shrimp Scampi", price: "$22", desc: "Garlic, butter, white wine, lemon, fresh herbs over pasta." },
];

const APPETIZERS = [
  { name: "French Fries", price: "$5", desc: "Crispy, salted, no shortcuts." },
  { name: "Garlic Bread w/ Cheese", price: "$10", desc: "Toasted, garlic butter, melted mozzarella." },
  { name: "Onion Rings", price: "$10", desc: "Hand-battered, golden, served hot." },
  { name: "Homemade Mozzarella Sticks", price: "$12", desc: "Made in-house, marinara on the side." },
  { name: "Stuffed Mushrooms", price: "$12", desc: "Baked with herbs and cheese." },
  { name: "Jalapeño Poppers (6)", price: "$10", desc: "Cream cheese stuffed, crispy outside." },
  { name: "Baked Meatballs (3)", price: "$12", desc: "Shane's sauce, parmesan, grilled bread." },
  { name: "Sweet Chili Shrimp (8)", price: "$14", desc: "Crispy shrimp tossed in sweet chili sauce." },
];

const SIDES = [
  { name: "Pasta / Shane's Sauce", price: "$9" },
  { name: "Side of 3 Meatballs or Sausage Link", price: "$10" },
  { name: "Side of Pasta / 1 Meatball", price: "$10" },
  { name: "Side of Pasta / 1 Sausage", price: "$10" },
  { name: "Side of Pasta / Meat Sauce", price: "$10" },
];

const TOPPINGS = [
  "Pepperoni", "Sausage", "Ground Beef", "Meatball", "Bacon", "Ham",
  "Chicken", "Banana Pepper", "Green Pepper", "Green Olive", "Garlic", "Tomato",
  "Red Onion", "Pineapple", "Mushrooms", "Jalapeño", "Black Olive", "Anchovy",
  "Spinach", "Basil",
];

const SAUCES = ["Mild", "Medium", "Hot", "Carolina Gold (Sweet & Tangy)", "Asian", "BBQ Honey", "BBQ Bourbon"];
const DRY_RUBS = ["Lemon Pepper", "Blackened", "Cajun", "Bourbon Sugar"];

const DRESSINGS = [
  "Pepper Parmesan (House)", "Blue Cheese", "Ranch", "Honey Mustard",
  "Italian", "Balsamic Vinaigrette", "Lime Vinaigrette", "Raspberry Vinaigrette",
  "Greek", "Thousand Island", "Oil & Vinegar",
];

function ListItem({ item }) {
  return (
    <div className="menu-list-item">
      <div className="item-info">
        <h4>{item.name}</h4>
        {item.desc && <p>{item.desc}</p>}
      </div>
      <span className="price">{item.price}</span>
    </div>
  );
}

export default function Menu() {
  const [active, setActive] = useState("pizza");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="menu-paper">
      <Seo
        title="Menu · Thin Crust Pizza, Wings & Hoagies in Sarasota"
        description="Shaner's Pizza menu: thin crust pizza, specialty pies, wings with homemade sauces, hoagies, salads, dinners. All prices listed. Order online or call (941) 927-2708."
        path="/menu"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            menuSchema(),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Menu", path: "/menu" },
            ]),
          ],
        }}
      />

      <section className="container page-hero">
        <span className="eyebrow"><span className="eyebrow-dot"></span> The full menu</span>
        <h1 className="h-1">Shaner's menu: <em className="italic-serif text-gold">thin crust pizza, wings & hoagies in Sarasota.</em></h1>
        <p className="lead">
          Thin crust pizza, six wing sauces, hoagies on Amoroso rolls, salads built right, and a short dinner list. Made fresh, priced fair.
        </p>
      </section>

      <div className="menu-tabs">
        <div className="menu-tabs-inner">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`menu-tab ${active === s.id ? "active" : ""}`}
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>

      {/* PIZZA */}
      <section className="menu-section container" id="pizza">
        <div className="menu-section-head">
          <div>
            <span className="eyebrow">01 · Build your own pizza</span>
            <h2 className="h-2">Build your own thin crust pizza</h2>
          </div>
          <p className="desc">Pick a size, pick your toppings. Dough made fresh daily. Twenty topping options.</p>
        </div>

        <div className="byo">
          <div>
            <h3 className="h-3">Pick a size</h3>
            <p>Same dough, three sizes. Topping prices scale with the pie.</p>
          </div>
          <div className="byo-tiers">
            <div className="byo-tier">
              <div><strong>Small 12"</strong><div className="desc" style={{ color: "var(--text-muted)" }}>Toppings +$2.25 each</div></div>
              <div className="price">$13</div>
            </div>
            <div className="byo-tier">
              <div><strong>Medium 14"</strong><div className="desc" style={{ color: "var(--text-muted)" }}>Toppings +$2.50 each</div></div>
              <div className="price">$15</div>
            </div>
            <div className="byo-tier">
              <div><strong>Large 16"</strong><div className="desc" style={{ color: "var(--text-muted)" }}>Toppings +$2.75 each</div></div>
              <div className="price">$17</div>
            </div>
          </div>
        </div>

        <div className="toppings-block">
          <h4>Toppings · pick any combo</h4>
          <div className="toppings-grid">
            {TOPPINGS.map((t) => (
              <div key={t}><span>{t}</span><span>add</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALTY PIES */}
      <section className="menu-section container" id="specialty">
        <div className="menu-section-head">
          <div>
            <span className="eyebrow">02 · Specialty pies</span>
            <h2 className="h-2">Specialty thin crust pizzas</h2>
          </div>
          <p className="desc">Five specialty pies, priced for small / medium / large. Same thin crust, fewer decisions.</p>
        </div>

        <div className="menu-list">
          {SPECIALTY.map((p) => (
            <ListItem key={p.name} item={p} />
          ))}
        </div>
      </section>

      {/* WINGS */}
      <section className="menu-section container" id="wings">
        <div className="menu-section-head">
          <div>
            <span className="eyebrow">03 · Wings</span>
            <h2 className="h-2">Wings with homemade sauces</h2>
          </div>
          <p className="desc">Order by the half, full, or king-size. Sauces are made in-house. Dry rubs hit different.</p>
        </div>

        <div className="byo" style={{ marginTop: 0 }}>
          <div className="byo-tiers" style={{ width: "100%" }}>
            <div className="byo-tier">
              <div><strong>6 Wings</strong><div className="desc" style={{ color: "var(--text-muted)" }}>Solo or share with one</div></div>
              <div className="price">$12</div>
            </div>
            <div className="byo-tier">
              <div><strong>12 Wings</strong><div className="desc" style={{ color: "var(--text-muted)" }}>For two or three</div></div>
              <div className="price">$20</div>
            </div>
            <div className="byo-tier">
              <div><strong>18 Wings</strong><div className="desc" style={{ color: "var(--text-muted)" }}>Tailgate territory</div></div>
              <div className="price">$28</div>
            </div>
          </div>
        </div>

        <div className="toppings-block">
          <h4>Homemade sauces</h4>
          <div className="toppings-grid">
            {SAUCES.map((s) => (<div key={s}><span>{s}</span><span>house</span></div>))}
          </div>
        </div>

        <div className="toppings-block">
          <h4>Dry rubs</h4>
          <div className="toppings-grid">
            {DRY_RUBS.map((r) => (<div key={r}><span>{r}</span><span>rub</span></div>))}
          </div>
        </div>
      </section>

      {/* SANDWICHES */}
      <section className="menu-section container" id="sandwiches">
        <div className="menu-section-head">
          <div>
            <span className="eyebrow">04 · Sandwiches</span>
            <h2 className="h-2">Hoagies & burgers on Amoroso rolls</h2>
          </div>
          <p className="desc">All sandwiches come with French fries or onion rings. Hoagies built on Amoroso rolls from Philly.</p>
        </div>
        <div className="menu-list">
          {SANDWICHES.map((i) => <ListItem key={i.name} item={i} />)}
        </div>
      </section>

      {/* SALADS */}
      <section className="menu-section container" id="salads">
        <div className="menu-section-head">
          <div>
            <span className="eyebrow">05 · Fields of green</span>
            <h2 className="h-2">Fresh salads</h2>
          </div>
          <p className="desc">Small or large. Add chicken, shrimp, or steak. Eleven dressings, including our house pepper parmesan.</p>
        </div>
        <div className="menu-list">
          {SALADS.map((i) => <ListItem key={i.name} item={i} />)}
        </div>

        <div className="toppings-block">
          <h4>Dressings</h4>
          <div className="toppings-grid">
            {DRESSINGS.map((d) => (<div key={d}><span>{d}</span><span></span></div>))}
          </div>
        </div>
      </section>

      {/* DINNERS */}
      <section className="menu-section container" id="dinners">
        <div className="menu-section-head">
          <div>
            <span className="eyebrow">06 · Dinners</span>
            <h2 className="h-2">Italian dinners</h2>
          </div>
          <p className="desc">Dinners include house or Caesar salad and garlic bread. Pasta choice: spaghetti, angel hair, or penne.</p>
        </div>
        <div className="menu-list">
          {DINNERS.map((i) => <ListItem key={i.name} item={i} />)}
        </div>
      </section>

      {/* APPETIZERS */}
      <section className="menu-section container" id="appetizers">
        <div className="menu-section-head">
          <div>
            <span className="eyebrow">07 · Appetizers</span>
            <h2 className="h-2">Appetizers</h2>
          </div>
          <p className="desc">Everything made to share, plated for the table.</p>
        </div>
        <div className="menu-list">
          {APPETIZERS.map((i) => <ListItem key={i.name} item={i} />)}
        </div>
      </section>

      {/* SIDES */}
      <section className="menu-section container" id="sides">
        <div className="menu-section-head">
          <div>
            <span className="eyebrow">08 · Sides</span>
            <h2 className="h-2">Sides</h2>
          </div>
          <p className="desc">Pair with a salad and a pizza. Done.</p>
        </div>
        <div className="menu-list">
          {SIDES.map((i) => <ListItem key={i.name} item={i} />)}
        </div>
      </section>

      <section className="section container" style={{ textAlign: "center" }}>
        <div className="divider-ornament"><span>⚾</span></div>
        <h2 className="h-2" style={{ marginBottom: 24 }}>Ready to order?</h2>
        <p style={{ color: "var(--text-muted)", maxWidth: "46ch", margin: "0 auto 36px", fontSize: 17 }}>
          Call us for pickup, or order delivery through BiteSquad, DoorDash, or GrubHub.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#order" className="btn btn-primary">Order Online</a>
          <a href="tel:9419272708" className="btn btn-ghost">Call (941) 927-2708</a>
        </div>
      </section>
    </div>
  );
}
