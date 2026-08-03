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
    href: "https://thecelticsunflower.square.site/",
    cta: "Shop the storefront",
  },
  {
    number: "02",
    eyebrow: "For your people",
    title: "Gifts with heart",
    text: "Thoughtful finds for birthdays, thank-yous, fresh starts, and just-because days.",
    symbol: "❋",
    href: "/gallery",
    cta: "Visit the gallery",
  },
  {
    number: "03",
    eyebrow: "Behind the sunflower",
    title: "Our story",
    text: "Meet the heart behind the shop and discover the care woven into every shelf.",
    symbol: "☾",
    href: "/about",
    cta: "Read our story",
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
          <img src="/logo-wordmark-teal.png" alt="" aria-hidden="true" />
        </a>
        <nav aria-label="Primary navigation">
          <a href="#finds">The finds</a>
          <a href="#visit">Come visit</a>
        </nav>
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
            <a className="text-link text-link--borderless" href="#visit">Today&apos;s hours <span aria-hidden="true">↓</span></a>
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
          Some of the pieces on our shelves are crafted in small lots by
          wonderful women. We&apos;re proud to support women entrepreneurs and
          share the creativity, care, and stories behind their work.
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
          {finds.map((item) => {
            const content = (
              <>
                <div className="find-card__top">
                  <span>{item.number}</span>
                  <i aria-hidden="true">{item.symbol}</i>
                </div>
                <p className="mini-label">{item.eyebrow}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {item.cta && (
                  <span className="find-card__cta">
                    {item.cta} <span aria-hidden="true">↗</span>
                  </span>
                )}
                <span className="find-card__line" />
              </>
            );

            return item.href ? (
              <a
                className="find-card find-card--link"
                href={item.href}
                key={item.number}
                aria-label={`${item.cta}: ${item.title}`}
              >
                {content}
              </a>
            ) : (
              <article className="find-card" key={item.number}>{content}</article>
            );
          })}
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
        <nav className="footer__socials" aria-label="Follow The Celtic Sunflower">
          <a href="https://www.instagram.com/thecelticsunflower/" target="_blank" rel="noreferrer">
            <span><strong>Instagram</strong><small>@thecelticsunflower</small></span>
            <i aria-hidden="true">↗</i>
          </a>
          <a href="https://www.facebook.com/thecelticsunflower/" target="_blank" rel="noreferrer">
            <span><strong>Facebook</strong><small>/thecelticsunflower</small></span>
            <i aria-hidden="true">↗</i>
          </a>
        </nav>
        <div className="footer__bottom">
          <span>Ocean Shores, Washington</span>
          <span>Made with warmth &amp; a little wonder</span>
          <a href="/admin" aria-label="Shopkeeper admin">Shopkeeper</a>
        </div>
      </footer>
    </main>
  );
}
