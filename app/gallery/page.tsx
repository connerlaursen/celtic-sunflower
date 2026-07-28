import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | The Celtic Sunflower",
  description:
    "Step inside The Celtic Sunflower in Ocean Shores through photographs of the shop, its products, and the little details that make it special.",
};

export default function GalleryPage() {
  return (
    <main className="gallery-page">
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="The Celtic Sunflower home">
          <img src="/logo-wordmark-teal.png" alt="" aria-hidden="true" />
        </a>
        <nav aria-label="Gallery navigation">
          <a href="/">Home</a>
          <a href="/#visit">Come visit</a>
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
          See the first photograph <span aria-hidden="true">↓</span>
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

        <figure className="gallery-feature">
          <div className="gallery-feature__frame">
            <img
              src="/gallery/storefront-exterior.jpg"
              alt="The bright blue exterior of The Celtic Sunflower shop in Ocean Shores"
            />
            <span className="gallery-feature__number" aria-hidden="true">01</span>
          </div>
          <figcaption>
            <span>Our storefront</span>
            <p>The Celtic Sunflower at The Boardwalk Shops in Ocean Shores, Washington.</p>
          </figcaption>
        </figure>
      </section>

      <section className="gallery-growing" aria-labelledby="gallery-growing-title">
        <div className="gallery-growing__sun" aria-hidden="true">✺</div>
        <p className="eyebrow eyebrow--center"><span>More to come</span></p>
        <h2 id="gallery-growing-title">This gallery will grow<br /><em>alongside the shop.</em></h2>
        <p>
          As new photographs arrive, we&apos;ll add more glimpses of the shop,
          our products, and the wonderful makers whose work fills our shelves.
        </p>
        <div className="gallery-growing__actions">
          <a className="button button--primary" href="/">Return home <span aria-hidden="true">←</span></a>
          <a className="text-link text-link--borderless" href="/#visit">Plan a visit <span aria-hidden="true">↗</span></a>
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
