import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { TicketCheckout } from "@/components/ticket-checkout";
import { pampamLive } from "@/lib/images";

export const metadata: Metadata = {
  title: "PamPam Live | DJ PamPam",
  description: "Preview a DJ PamPam show and its on-site checkout.",
};

export default function ShowPage() {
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
        <section className="section detail-show" aria-labelledby="show-title">
          <div className="wrap detail-grid">
            <div className="detail-copy">
              <p className="eyebrow section-kicker">
                <span className="disc-mark" aria-hidden="true"></span> Sample event
              </p>
              <h1 id="show-title">
                PamPam
                <br /> Live<span>.</span>
              </h1>
              <p>This preview shows how a PamPam event listing and on-site checkout will look.</p>
              <dl className="show-facts">
                <div>
                  <dt>Date</dt>
                  <dd>To be announced</dd>
                </div>
                <div>
                  <dt>Venue</dt>
                  <dd>Lagos, venue TBA</dd>
                </div>
              </dl>
              <div className="detail-actions">
                <TicketCheckout />
                <Link className="button button-outline" href="/recap">
                  See a recap
                </Link>
              </div>
            </div>
            <figure className="show-poster">
              <Image
                src={pampamLive}
                alt="DJ PamPam behind the decks"
                sizes="(max-width: 670px) 100vw, 475px"
                loading="eager"
                fetchPriority="high"
              />
              <figcaption>
                Everybody
                <br /> Loves PamPam<span>.</span>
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
