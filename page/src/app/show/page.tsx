import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BackButton } from "@/components/back-button";
import { Brand } from "@/components/brand";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { TicketCheckout } from "@/components/ticket-checkout";
import { pampamLive } from "@/lib/images";
import { Reveal } from "@/motion/reveal";

export const metadata: Metadata = {
  title: "PamPam Live | DJ PamPam",
  description: "Preview a DJ PamPam show and its on-site checkout.",
};

export default function ShowPage() {
  return (
    <PageTransition path="/show">
      <header className="header">
        <div className="wrap detail-nav">
          <div className="detail-nav-start">
            <BackButton />
            <Brand />
          </div>
          <nav aria-label="Main navigation">
            <Link href="/#shows">Shows</Link>
            <Link href="/#booking">Book PamPam</Link>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="section detail-show" aria-labelledby="show-title">
          <div className="wrap detail-grid">
            <Reveal className="detail-copy">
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
            </Reveal>
            <Reveal as="figure" className="show-poster" variant="stamp" delay={0.15}>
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
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </PageTransition>
  );
}
