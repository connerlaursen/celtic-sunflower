import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Meet the heart behind The Celtic Sunflower, an independently owned gift and home shop in Ocean Shores, Washington.",
};

const values = [
  {
    number: "01",
    symbol: "✦",
    title: "Women supporting women",
    text: "Our shelves proudly include goods crafted in small lots by talented women and women-led businesses.",
  },
  {
    number: "02",
    symbol: "❋",
    title: "A little less ordinary",
    text: "We look for pieces with character, usefulness, humor, and just enough surprise to feel truly special.",
  },
  {
    number: "03",
    symbol: "☾",
    title: "Homes with a heartbeat",
    text: "The best rooms feel collected over time, and the best gifts feel chosen for one particular person.",
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="The Celtic Sunflower home">
          <img src="/logo-wordmark-teal.png" alt="" aria-hidden="true" />
        </Link>
        <nav aria-label="About page navigation">
          <Link href="/">Home</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/#visit">Come visit</Link>
        </nav>
      </header>

      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero__copy">
          <div className="orbit-mark" aria-hidden="true"><span>✦</span><i>☾</i></div>
          <p className="eyebrow"><span>Our story</span></p>
          <h1 id="about-title">The heart behind<br /><em>the sunflower.</em></h1>
          <p>
            An independently owned shop shaped by curiosity, warmth, and the
            belief that everyday things should carry a little joy.
          </p>
          <a className="text-link text-link--borderless" href="#story">
            Come get acquainted <span aria-hidden="true">↓</span>
          </a>
        </div>

        <figure className="about-hero__portrait">
          <div className="about-photo-frame">
            <img
              src="/gallery/storefront-boardwalk.webp"
              alt="The open entrance to The Celtic Sunflower along the Ocean Shores boardwalk"
              width="1350"
              height="1800"
            />
            <span className="about-photo-frame__mark" aria-hidden="true">✺</span>
          </div>
          <figcaption>
            <span>Ocean Shores, Washington</span>
            <p>A bright blue door, an ever-changing collection, and a warm welcome.</p>
          </figcaption>
        </figure>
      </section>

      <section className="about-story" id="story" aria-labelledby="about-story-title">
        <div className="about-story__number" aria-hidden="true">
          <span>01</span>
          <i>✦</i>
        </div>
        <div className="about-story__copy">
          <p className="eyebrow"><span>The shop</span></p>
          <h2 id="about-story-title">A place to find something that feels like <em>you.</em></h2>
          <div className="about-story__columns">
            <p>
              The Celtic Sunflower is a small gift and home shop tucked into
              The Boardwalk Shops in Ocean Shores. It is made for people who
              still love the pleasure of browsing slowly and discovering the
              one thing they did not know they were looking for.
            </p>
            <p>
              Rather than filling the shelves with more of the same, the shop
              gathers a lively mix of soulful homewares, playful gifts, coastal
              comforts, and small wonders—pieces chosen for their charm, story,
              usefulness, and wonderful personality.
            </p>
          </div>
        </div>
      </section>

      <section className="about-owner" aria-labelledby="about-owner-title">
        <div className="about-owner__image">
          <img
            src="/gallery/shop-interior-wide.webp"
            alt="A wide view of the colorful, gift-filled interior of The Celtic Sunflower"
            width="1800"
            height="1350"
            loading="lazy"
          />
          <span aria-hidden="true">rooted in wonder<br />gathered with care</span>
        </div>
        <div className="about-owner__copy">
          <p className="eyebrow"><span>Meet the shopkeeper</span></p>
          <h2 id="about-owner-title">Curated by a real person,<br /><em>with real joy.</em></h2>
          <p>
            Behind every shelf is an owner who notices the little things—the
            shape of a mug, the story of a maker, the way one thoughtful object
            can change the feeling of a room.
          </p>
          <p>
            Each collection is brought together with an eye for beauty and a
            fondness for the unexpected. Whenever possible, the shop celebrates
            women entrepreneurs and small-batch makers whose care can be felt in
            the things they create.
          </p>
          <blockquote>
            “Turning homes into havens, one gift at a time.”
          </blockquote>
        </div>
      </section>

      <section className="about-values" aria-labelledby="about-values-title">
        <div className="about-values__heading">
          <div>
            <p className="eyebrow"><span>Kept close to heart</span></p>
            <h2 id="about-values-title">What guides<br /><em>the gathering.</em></h2>
          </div>
          <p>
            A few simple ideas shape what comes through the door and what earns
            a place on the shelves.
          </p>
        </div>
        <div className="about-values__grid">
          {values.map((value) => (
            <article className="about-value" key={value.number}>
              <div>
                <span>{value.number}</span>
                <i aria-hidden="true">{value.symbol}</i>
              </div>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-visit" aria-labelledby="about-visit-title">
        <div className="about-visit__sun" aria-hidden="true">✺</div>
        <p className="eyebrow eyebrow--center"><span>The best way to know us</span></p>
        <h2 id="about-visit-title">Come for the coast.<br /><em>Stay for the treasure hunt.</em></h2>
        <p>Step inside, wander awhile, and see what found its way to the shelves this week.</p>
        <div className="about-visit__actions">
          <Link className="button button--primary" href="/#visit">Plan your visit <span aria-hidden="true">→</span></Link>
          <Link className="text-link text-link--borderless" href="/gallery">See the gallery <span aria-hidden="true">↗</span></Link>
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
          <Link href="/admin" aria-label="Shopkeeper admin">Shopkeeper</Link>
        </div>
      </footer>
    </main>
  );
}
