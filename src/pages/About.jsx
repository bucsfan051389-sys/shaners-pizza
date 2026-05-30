import React from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal.jsx";
import Seo, { breadcrumbSchema } from "../components/Seo.jsx";

const TIMELINE = [
  { year: 1955, title: "Born in Racine, Wisconsin", desc: "Shane William Rawley, July 27, 1955. Played baseball and basketball at William Horlick High School." },
  { year: 1974, title: "Signed by the Montreal Expos", desc: "First pro contract. Sent to Sarasota to play in the Florida Gulf Coast League." },
  { year: 1978, title: "MLB debut with Seattle Mariners", desc: "First major league win against the Texas Rangers, May 20, 1978." },
  { year: 1982, title: "Moved to Sarasota full-time", desc: "Earned his pilot's license in 1980. Settled the family in Sarasota for good." },
  { year: 1986, title: "Named to the National League All-Star Team", desc: "Pitching for the Philadelphia Phillies. Career-best season the following year (17-11, second in the league in wins)." },
  { year: 1989, title: "Final MLB season with Minnesota Twins", desc: "16-year pro career. 12 major league seasons. Career record: 111 wins, 40 saves." },
  { year: 1991, title: "Opened Shaner's Pizzeria in Gulf Gate", desc: "Brought the thin crust pizza, brought the baseball memorabilia, brought the card tricks. Hasn't stopped since." },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Shane Rawley · Owner of Shaner's Pizza"
        description="Shane Rawley pitched 12 years in the MLB (Mariners, Yankees, Phillies, Twins) before opening Shaner's Pizza in Gulf Gate Sarasota in 1991. Learn his story."
        path="/about"
        image="/img/shane-portrait.jpg"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              name: "Shane William Rawley",
              jobTitle: "Owner, Shaner's Pizza",
              birthDate: "1955-07-27",
              birthPlace: "Racine, WI",
              description: "Former MLB pitcher (1978-1989), 1986 All-Star, 12 major league seasons across Seattle Mariners, New York Yankees, Philadelphia Phillies, and Minnesota Twins.",
              award: "1986 National League All-Star",
            },
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]),
          ],
        }}
      />

      <section className="about-hero">
        <div className="about-hero-img">
          <img src="/img/baseball.jpg" alt="Baseball memorabilia at Shaner's Pizza" />
        </div>
        <div className="container about-hero-text">
          <span className="eyebrow"><span className="eyebrow-dot"></span> Meet Shane</span>
          <h1 className="h-1">From the big leagues <em className="italic-serif text-gold">to Gulf Gate Village.</em></h1>
          <p className="lead">
            Shane Rawley pitched twelve seasons in the major leagues. Mariners, Yankees, Phillies, Twins. He's been making thin crust pizza in Sarasota even longer.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="chapter">
          <Reveal className="chapter-img">
            <img src="/img/shane-portrait.jpg" alt="Shane Rawley at Shaner's Pizzeria" />
          </Reveal>
          <Reveal className="chapter-text">
            <div className="chapter-num">Chapter 01 · The note from Shane</div>
            <h2 className="h-2">Hello friends. Welcome to Shaner's.</h2>
            <p>
              Hard to believe I've been selling pizza more than twice as long as I played baseball. I still might have an inning in me, but I'd have a hard time covering first base on a grounder. So much for that.
            </p>
            <p>
              Please enjoy your time at Shaner's and feel free to ask me anything baseball-related. I love interacting with everyone, especially the kids. I love card tricks too, so don't be afraid to pull me over to show you one. They might not be good, but they're fun for me.
            </p>
            <p>
              Enjoy.
            </p>
            <div className="story-quote" style={{ marginTop: 24 }}>
              <p style={{ fontStyle: "normal", fontFamily: "var(--font-display)" }}>Shane Rawley</p>
            </div>
          </Reveal>
        </div>

        <div className="chapter">
          <Reveal className="chapter-img">
            <img src="/img/baseball.jpg" alt="Baseball memorabilia and MLB career mementos" />
          </Reveal>
          <Reveal className="chapter-text">
            <div className="chapter-num">Chapter 02 · The baseball years</div>
            <h2 className="h-2">Sixteen years pro. Twelve in the majors.</h2>
            <p>
              Signed by the Montreal Expos out of Indian Hills Community College in 1974. They sent me to Sarasota to play in the Florida Gulf Coast League that same year, which is how this town first got under my skin.
            </p>
            <p>
              Four years with the Seattle Mariners, two and a half with the New York Yankees, four and a half with the Philadelphia Phillies, one with the Minnesota Twins. First major league win against the Texas Rangers on May 20, 1978.
            </p>
            <div className="pull">"Named NL Pitcher of the Month for August 1985. Four wins, zero losses, 1.72 ERA, four complete games and two shutouts."</div>
            <p>
              Made the 1986 All-Star Team. Best year was 1987: seventeen wins, eleven losses, second in the league in wins. Career record: 111 wins, 40 saves. Phillies Player Representative from 1985 to 1988.
            </p>
          </Reveal>
        </div>

        <div className="chapter">
          <Reveal className="chapter-img">
            <img src="/img/pizza-thin-crust.jpg" alt="Thin crust pizza at Shaner's" />
          </Reveal>
          <Reveal className="chapter-text">
            <div className="chapter-num">Chapter 03 · The pizza years</div>
            <h2 className="h-2">Thirty years and counting on Superior Avenue.</h2>
            <p>
              Moved the family to Sarasota for good in 1982. Earned my pilot's license in 1980. Opened Shaner's Pizzeria in Gulf Gate Village in 1991, two years after the last MLB pitch.
            </p>
            <p>
              Hobbies these days: writing, tennis, golf, flying, traveling, kayak, fishing, reading. Married Yvonne Hebda in 2020. Three kids: Andrew, Sarah, and Grant.
            </p>
            <p>
              The pizza hasn't changed much. Same thin crust. Same dough made fresh daily. Same baseball memorabilia on the walls. Same Shane behind the counter on a good day, ready to show you a card trick.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="section timeline">
        <div className="container">
          <Reveal className="sec-head center" style={{ marginBottom: 80 }}>
            <span className="eyebrow">A short timeline</span>
            <h2 className="h-2">Sixteen years pro ball, thirty-plus years pizza.</h2>
          </Reveal>

          <div className="timeline-list">
            {TIMELINE.map((t) => (
              <Reveal className="tl-item" key={t.year}>
                <div className="year">{t.year}</div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Career stats */}
      <section className="section container">
        <Reveal className="sec-head center">
          <span className="eyebrow">Career stats</span>
          <h2 className="h-2">The major league lines.</h2>
        </Reveal>

        <div className="catering-stats" style={{ margin: "0 auto", maxWidth: 900 }}>
          {[
            ["12", "MLB seasons"],
            ["111", "Career wins"],
            ["40", "Career saves"],
            ["1986", "NL All-Star"],
          ].map(([n, l], i) => (
            <Reveal className="catering-stat" key={l} delay={i * 0.06}>
              <div className="num">{n}</div>
              <div className="label">{l}</div>
            </Reveal>
          ))}
        </div>

        <div style={{ marginTop: 40, textAlign: "center" }}>
          <p style={{ color: "var(--text-muted)", maxWidth: "60ch", margin: "0 auto", fontSize: 15, lineHeight: 1.8 }}>
            Mariners (1978-81). Yankees (1982-84). Phillies (1984-88). Twins (1989). Named NL Pitcher of the Month for August 1985. Phillies Player Representative 1985-88.
          </p>
        </div>
      </section>

      <section className="section container" style={{ textAlign: "center" }}>
        <div className="divider-ornament"><span>⚾</span></div>
        <h2 className="h-2" style={{ marginBottom: 24 }}>Come say hello.</h2>
        <p style={{ color: "var(--text-muted)", maxWidth: "46ch", margin: "0 auto 36px", fontSize: 17 }}>
          Walk into Shaner's, ask Shane a baseball question, request a card trick. He'd love that.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/location" className="btn btn-primary">Get directions</Link>
          <Link to="/menu" className="btn btn-ghost btn-arrow">See the menu</Link>
        </div>
      </section>
    </>
  );
}
