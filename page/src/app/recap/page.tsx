import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BackButton } from "@/components/back-button";
import { Brand } from "@/components/brand";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { pampamLive } from "@/lib/images";
import { Reveal } from "@/motion/reveal";

export const metadata: Metadata = {
  title: "From the Booth | DJ PamPam",
  description: "A photo from the booth with DJ PamPam.",
};

export default function RecapPage() {
  return (
    <PageTransition path="/recap">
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
        <section className="section detail-show" aria-labelledby="recap-title">
          <div className="wrap detail-grid">
            <Reveal className="detail-copy">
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
            </Reveal>
            <Reveal as="figure" className="recap-print" variant="stamp" delay={0.15}>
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
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </PageTransition>
  );
}
