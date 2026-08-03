import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gallery | The Celtic Sunflower",
  description:
    "Step inside The Celtic Sunflower in Ocean Shores through photographs of the shop, its products, and the little details that make it special.",
};

const galleryItems = [
  {
    src: "/gallery/glass-mushroom-lamps.webp",
    alt: "Colorful blown-glass mushroom lamps glowing on a shop display",
    label: "Little lights",
  },
  {
    src: "/gallery/beach-house-teas.webp",
    alt: "Shelves filled with colorful small-batch Beach House Teas",
    label: "Small-batch teas",
  },
  {
    src: "/gallery/coastal-display.webp",
    alt: "A layered display of coastal home decor and gifts",
    label: "Coastal finds",
  },
  {
    src: "/gallery/cards-and-books.webp",
    alt: "A bright corner of the shop filled with cards, books, and gifts",
    label: "Cards & stories",
  },
  {
    src: "/gallery/greeting-cards.webp",
    alt: "A wall of colorful greeting cards and illustrated paper goods",
    label: "Paper goods",
    wide: true,
  },
  {
    src: "/gallery/botanical-home-decor.webp",
    alt: "A lush display of botanical home decor, candles, and curiosities",
    label: "For the nest",
  },
  {
    src: "/gallery/local-art-display.webp",
    alt: "A shop corner with framed local art, wooden boxes, and handmade goods",
    label: "Made with care",
  },
  {
    src: "/gallery/colorful-animal-mugs.webp",
    alt: "Shelves of colorful illustrated animal mugs and fragrant potpourri",
    label: "Everyday delight",
  },
  {
    src: "/gallery/candles-and-fragrance.webp",
    alt: "A shelf of candles, fragrance sprays, and reed diffusers",
    label: "Lovely scents",
  },
  {
    src: "/gallery/garden-seed-packets.webp",
    alt: "Colorfully illustrated seed packets and a moon gardening calendar",
    label: "Garden magic",
  },
  {
    src: "/gallery/shop-interior.webp",
    alt: "A wide view across the gift-filled interior of The Celtic Sunflower",
    label: "Inside the shop",
  },
  {
    src: "/gallery/shop-interior-wide.webp",
    alt: "A panoramic view of the shop's displays and bright windows",
    label: "Room to wander",
    wide: true,
  },
  {
    src: "/gallery/watercolor-workbooks.webp",
    alt: "Watercolor workbooks and paint brush rests arranged on a shelf",
    label: "Creative finds",
  },
  {
    src: "/gallery/coastal-barware.webp",
    alt: "Coastal bottle openers, cocktail games, and colorful glassware",
    label: "Raise a glass",
  },
  {
    src: "/gallery/drink-mixers-and-flasks.webp",
    alt: "Illustrated flasks, drink mixers, and locally inspired gifts",
    label: "Playful gifts",
  },
];

export default function GalleryPage() {
  return (
    <main className="gallery-page">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="The Celtic Sunflower home">
          <img src="/logo-wordmark-teal.png" alt="" aria-hidden="true" />
        </Link>
        <nav aria-label="Gallery navigation">
          <Link href="/">Home</Link>
          <Link href="/#visit">Come visit</Link>
        </nav>
      </header>

      <section className="gallery-hero" aria-labelledby="gallery-title">
        <div className="orbit-mark" aria-hidden="true"><span>✦</span><i>☾</i></div>
        <p className="eyebrow eyebrow--center"><span>Inside the Celtic Sunflower</span></p>
        <h1 id="gallery-title">A little glimpse of<br /><em>the magic.</em></h1>
        <p>
          Wander through photographs of our Ocean Shores shop, the treasures
          on our shelves, and the thoughtful details tucked into every corner.
        </p>
        <a className="text-link text-link--borderless" href="#gallery">
          See the gallery <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section className="gallery-showcase" id="gallery" aria-labelledby="gallery-feature-title">
        <div className="gallery-showcase__intro">
          <p className="eyebrow"><span>From Ocean Shores</span></p>
          <h2 id="gallery-feature-title">Where the treasure hunt <em>begins.</em></h2>
          <p>
            Our bright blue storefront is tucked into The Boardwalk Shops,
            ready to welcome curious browsers, thoughtful gift-givers, and
            anyone who believes the best finds have a story to tell.
          </p>
        </div>

        <div className="gallery-storefronts">
          <figure className="gallery-feature gallery-feature--primary">
            <a
              className="gallery-feature__frame"
              href="/gallery/storefront-front.webp"
              target="_blank"
              rel="noreferrer"
              aria-label="View the front of The Celtic Sunflower full size"
            >
              <img
                src="/gallery/storefront-front.webp"
                alt="The bright blue exterior of The Celtic Sunflower under a clear Ocean Shores sky"
                width="1350"
                height="1800"
                decoding="async"
              />
              <span className="gallery-feature__number" aria-hidden="true">01</span>
            </a>
            <figcaption>
              <span>Our storefront</span>
              <p>The bright blue shop at The Boardwalk Shops in Ocean Shores, Washington.</p>
            </figcaption>
          </figure>

          <figure className="gallery-feature gallery-feature--secondary">
            <a
              className="gallery-feature__frame"
              href="/gallery/storefront-boardwalk.webp"
              target="_blank"
              rel="noreferrer"
              aria-label="View the boardwalk entrance to The Celtic Sunflower full size"
            >
              <img
                src="/gallery/storefront-boardwalk.webp"
                alt="The open entrance to The Celtic Sunflower along the sunny boardwalk"
                width="1350"
                height="1800"
                decoding="async"
              />
              <span className="gallery-feature__number" aria-hidden="true">02</span>
            </a>
            <figcaption>
              <span>Come on in</span>
              <p>Follow the boardwalk to a shop full of color, character, and unexpected finds.</p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="gallery-collection" aria-labelledby="gallery-collection-title">
        <div className="gallery-collection__heading">
          <div>
            <p className="eyebrow"><span>On our shelves</span></p>
            <h2 id="gallery-collection-title">Beautiful things,<br /><em>gathered together.</em></h2>
          </div>
          <p>
            Step inside for a closer look at handmade treasures, coastal comforts,
            useful little luxuries, and gifts with plenty of personality. Select
            any photograph to see it larger.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <figure className="gallery-tile" key={item.src}>
              <a
                className="gallery-tile__image"
                href={item.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${item.label.toLowerCase()} photograph full size`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.wide ? 1800 : 1350}
                  height={item.wide ? 1350 : 1800}
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <figcaption>
                <span aria-hidden="true">{String(index + 3).padStart(2, "0")}</span>
                <p>{item.label}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="gallery-growing" aria-labelledby="gallery-growing-title">
        <div className="gallery-growing__sun" aria-hidden="true">✺</div>
        <p className="eyebrow eyebrow--center"><span>Come see for yourself</span></p>
        <h2 id="gallery-growing-title">The shelves are always<br /><em>changing.</em></h2>
        <p>
          Every visit brings a different mix of small-batch goods, soulful
          home finds, and wonderful surprises gathered from makers near and far.
        </p>
        <div className="gallery-growing__actions">
          <Link className="button button--primary" href="/">Return home <span aria-hidden="true">←</span></Link>
          <Link className="text-link text-link--borderless" href="/#visit">Plan a visit <span aria-hidden="true">↗</span></Link>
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
