import type { Metadata } from "next";
import { getPublicSettings } from "../db/site-settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Celtic Sunflower | Gifts & Home in Ocean Shores",
  description:
    "A whimsical, eclectic gift and home shop in Ocean Shores, Washington—turning homes into havens one gift at a time.",
};

const finds = [
  {
    number: "01",
    eyebrow: "For the nest",
    title: "Storied homewares",
    text: "Warm, useful pieces with patina, personality, and a little something unexpected.",
    symbol: "✦",
  },
  {
    number: "02",
    eyebrow: "For your people",
    title: "Gifts with heart",
    text: "Thoughtful finds for birthdays, thank-yous, fresh starts, and just-because days.",
    symbol: "❋",
  },
  {
    number: "03",
    eyebrow: "For the curious",
    title: "Tiny treasures",
    text: "Whimsical objects, coastal curiosities, and details that make a room feel like yours.",
    symbol: "☾",
  },
];

export default async function Home() {
  const settings = await getPublicSettings();

  return (
    <main>
      {settings.isClosed && (
        <aside className="closed-banner" aria-label="Shop closure notice">
          <span className="closed-banner__sun" aria-hidden="true">✺</span>
          <p>
            <strong>{settings.closedMessage || "The shop is closed today."}</strong>
            {settings.reopensNote && <span>{settings.reopensNote}</span>}
          </p>
          <a href="#visit">See shop hours</a>
        </aside>
      )}

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="The Celtic Sunflower home">
          <span className="wordmark__mark" aria-hidden="true">✺</span>
          <span>The Celtic Sunflower</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#finds">The finds</a>
          <a href="#story">Our story</a>
          <a href="#visit">Come visit</a>
        </nav>
        <a className="header-cta" href="#visit">Plan a visit <span aria-hidden="true">↘</span></a>
      </header>

      <section className="hero" id="top">
        <img
          className="hero__art"
          src="/hero-sunflower.jpg"
          alt=""
          aria-hidden="true"
        />
        <div className="hero__wash" />
        <div className="hero__content">
          <p className="eyebrow"><span>Ocean Shores, Washington</span></p>
          <h1>Find the thing<br />that feels like <em>you.</em></h1>
          <p className="hero__lede">
            An ever-changing collection of soulful gifts, uncommon home finds,
            and small wonders gathered for joyful living.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#finds">Wander through <span aria-hidden="true">→</span></a>
            <a className="text-link" href="#visit">Today&apos;s hours <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <p className="hero__motto">Turning homes into havens, one gift at a time</p>
        <div className="hero__scroll" aria-hidden="true"><span>Scroll to explore</span><i /></div>
      </section>

      <section className="intro" aria-labelledby="intro-title">
        <div className="orbit-mark" aria-hidden="true"><span>✦</span><i>☾</i></div>
        <p className="eyebrow eyebrow--center"><span>Come in curious</span></p>
        <h2 id="intro-title">A shop for the <em>beautifully</em><br />unexpected.</h2>
        <p>
          We believe a home should tell your story—and the best gifts feel like
          they could only belong to one person. Our shelves are full of pieces
          chosen for their charm, warmth, wit, and wonderful imperfections.
        </p>
      </section>

      <section className="finds" id="finds" aria-labelledby="finds-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span>On our shelves</span></p>
            <h2 id="finds-title">Things with a little <em>story</em> in them.</h2>
          </div>
          <p>New treasures drift in often. The delight is in never quite knowing what you&apos;ll find.</p>
        </div>
        <div className="finds-grid">
          {finds.map((item) => (
            <article className="find-card" key={item.number}>
              <div className="find-card__top">
                <span>{item.number}</span>
                <i aria-hidden="true">{item.symbol}</i>
              </div>
              <p className="mini-label">{item.eyebrow}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="find-card__line" />
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="story" aria-labelledby="story-title">
        <div className="story__art" aria-hidden="true">
          <div className="sun-disc">
            <span>CS</span>
          </div>
          <p>rooted in wonder<br />gathered with care</p>
          <span className="story__star story__star--one">✦</span>
          <span className="story__star story__star--two">✺</span>
          <span className="story__moon">☾</span>
        </div>
        <div className="story__copy">
          <p className="eyebrow"><span>Our story</span></p>
          <h2 id="story-title">A sunny little place to <em>linger.</em></h2>
          <p className="story__lead">
            The Celtic Sunflower is a love letter to cozy rooms, meaningful
            objects, and the simple pleasure of finding exactly the right thing.
          </p>
          <p>
            Tucked away in Ocean Shores, we gather an eclectic mix that feels
            collected, never coordinated—old-soul textures beside playful new
            pieces, practical comforts next to a touch of magic. Come browse
            slowly. We hope you leave a little more inspired than you arrived.
          </p>
          <a className="text-link text-link--light" href="#visit">Come say hello <span aria-hidden="true">↘</span></a>
        </div>
      </section>

      <section className="visit" id="visit" aria-labelledby="visit-title">
        <div className="visit__heading">
          <p className="eyebrow eyebrow--center"><span>Plan your wander</span></p>
          <h2 id="visit-title">The door&apos;s open.<br /><em>Come on in.</em></h2>
          <p>We&apos;re in Ocean Shores, where the forest meets the sea.</p>
        </div>
        <div className="visit__grid">
          <article className="hours-card">
            <div className="card-heading">
              <span className="card-heading__icon" aria-hidden="true">☀</span>
              <div><p>Shop hours</p><h3>When to find us</h3></div>
            </div>
            <dl className="hours-list">
              {settings.hours.map(({ day, value }) => (
                <div key={day} className={value.toLowerCase().includes("closed") ? "is-closed" : ""}>
                  <dt>{day}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="hours-note"><span aria-hidden="true">✦</span> Holiday and seasonal hours may wander a little. Check the notice at the top of the page before heading over.</p>
          </article>

          <article className="location-card">
            <div className="location-card__constellation" aria-hidden="true">✦ <i>·</i> ☾ <i>·</i> ✺</div>
            <p className="mini-label">Find us by the sea</p>
            <h3>Ocean Shores,<br />Washington</h3>
            <p>Come for the coast. Stay for the treasure hunt.</p>
            <a className="button button--cream" href="https://www.google.com/maps/search/?api=1&query=The+Celtic+Sunflower+Ocean+Shores+Washington" target="_blank" rel="noreferrer">
              Open in maps <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </section>

      <footer>
        <div className="footer__sun" aria-hidden="true">✺</div>
        <p className="footer__name">The Celtic Sunflower</p>
        <p className="footer__tagline">Turning homes into havens one gift at a time.</p>
        <div className="footer__bottom">
          <span>Ocean Shores, Washington</span>
          <span>Made with warmth &amp; a little wonder</span>
          <a href="/admin" aria-label="Shopkeeper admin">Shopkeeper</a>
        </div>
      </footer>
    </main>
  );
}
