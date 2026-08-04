import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Meet Pat Kelsey, the owner of The Celtic Sunflower, and her shop dogs Ziggy and Poppy in Ocean Shores, Washington.",
};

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

      <section className="about-pat" aria-labelledby="about-title">
        <figure className="about-pat__portrait">
          <div className="about-pat__frame">
            <img
              src="/about/pat-kelsey.jpg"
              alt="Pat Kelsey, owner of The Celtic Sunflower, smiling inside her shop"
              width="1080"
              height="1351"
            />
            <span aria-hidden="true">✺</span>
          </div>
          <figcaption>
            <strong>Pat Kelsey</strong>
            <p>Owner, shopkeeper, and heart behind The Celtic Sunflower.</p>
          </figcaption>
        </figure>

        <div className="about-pat__copy">
          <p className="eyebrow"><span>Meet the shopkeeper</span></p>
          <h1 id="about-title">A long-held dream,<br /><em>finally in bloom.</em></h1>
          <p>
            My name is Pat Kelsey. My husband, Bob, and I have called Ocean
            Shores home full time since 2016. I dreamed of opening a store that
            same year, but life led me to a regular nine-to-five first. After
            retiring in 2022, I finally opened The Celtic Sunflower that
            October in its first location.
          </p>
          <p>
            In February 2025, the shop found its current colorful home. Owning
            a business has a learning curve, but it has been exciting and fun. I
            could not do it without Bob, our family and friends, the Ocean Shores
            business community that welcomed me, and every customer who has
            shopped here and shared kind feedback.
          </p>
          <p>
            Welcome to a haven of thoughtfully curated treasures—cards, teas,
            soaps, candles, and so much more. Whenever I can, I choose
            small-batch goods from talented women makers and women-owned brands,
            so every purchase can help another dream take root.
          </p>
          <blockquote>
            “To everyone who has supported this little shop: I love and
            appreciate you all.”
          </blockquote>
        </div>
      </section>

      <section className="about-pups" aria-labelledby="about-pups-title">
        <div className="about-pups__copy">
          <p className="eyebrow"><span>The welcoming committee</span></p>
          <h2 id="about-pups-title">Meet Ziggy<br />&amp; <em>Poppy.</em></h2>
          <p>
            Pat&apos;s Yorkies are her constant companions and the shop&apos;s
            unofficial greeters. Poppy is the reddish-colored girl, and Ziggy
            is the gray boy; both are often nearby while Pat tends the shelves,
            keeps an eye out for new treasures, and welcomes visitors through
            the bright blue door.
          </p>
          <p>
            If they are in for the day, you may spot the pair supervising the
            shop—or simply adding a little extra personality to the treasure
            hunt.
          </p>
        </div>
        <figure className="about-pups__portrait">
          <div className="about-pups__frame">
            <img
              src="/about/ziggy-poppy.jpg"
              alt="Ziggy and Poppy, Pat's two Yorkies, sitting together inside The Celtic Sunflower"
              width="1080"
              height="1351"
              loading="lazy"
            />
            <span aria-hidden="true">☾</span>
          </div>
          <figcaption>
            <strong>Ziggy &amp; Poppy</strong>
            <p>Shop dogs, faithful companions, and professional charmers.</p>
          </figcaption>
        </figure>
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
