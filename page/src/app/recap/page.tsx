import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { pampamLive } from "@/lib/images";

export const metadata: Metadata = {
  title: "From the Booth | DJ PamPam",
  description: "A photo from the booth with DJ PamPam.",
};

export default function RecapPage() {
  return (
    <>
      <header className="header">
        <div className="wrap detail-nav">
          <Brand />
          <nav aria-label="Main navigation">
            <Link href="/#shows">Shows</Link>
            <Link href="/#booking">Book PamPam</Link>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="section detail-show" aria-labelledby="recap-title">
          <div className="wrap detail-grid">
            <div className="detail-copy">
              <p className="eyebrow section-kicker">
                <span className="disc-mark" aria-hidden="true"></span> Show recap
              </p>
              <h1 id="recap-title">
                From
                <br /> the booth<span>.</span>
              </h1>
              <p>PamPam mid-set, working the decks in the middle of the crowd.</p>
              <p className="detail-note">Venue, date, and clips are pending.</p>
              <div className="detail-actions">
                <a className="button button-red" href="/assets/pampam-live.jpg">
                  Open full-size photo
                </a>
                <Link className="button button-outline" href="/#mixes">
                  DJ’s Corner
                </Link>
              </div>
            </div>
            <figure className="recap-print">
              <Image
                src={pampamLive}
                alt="DJ PamPam reaching over the decks during a live set"
                sizes="(max-width: 670px) 100vw, 50vw"
                loading="eager"
                fetchPriority="high"
              />
              <figcaption>
                <span className="disc-mark" aria-hidden="true"></span> PamPam at the decks
              </figcaption>
            </figure>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <Brand />
          <p>
            DJ PamPam <span className="disc-mark" aria-hidden="true"></span> Lagos,
            Nigeria
          </p>
        </div>
      </footer>
    </>
  );
}
