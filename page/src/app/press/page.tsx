import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BackButton } from "@/components/back-button";
import { Brand } from "@/components/brand";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { logo, pampamLive } from "@/lib/images";
import { Reveal } from "@/motion/reveal";

export const metadata: Metadata = {
  title: "Press Kit | DJ PamPam",
  description: "Download DJ PamPam’s preview press kit.",
};

export default function PressPage() {
  return (
    <PageTransition path="/press">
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
        <section className="section detail-show" aria-labelledby="press-title">
          <div className="wrap detail-grid">
            <Reveal className="detail-copy">
              <p className="eyebrow section-kicker">
                <span className="disc-mark" aria-hidden="true"></span> For promoters &amp; media
              </p>
              <h1 id="press-title">
                Press
                <br /> kit<span>.</span>
              </h1>
              <p>DJ PamPam is a Lagos-based DJ and the artist behind Everybody Loves PamPam.</p>
              <ul className="press-assets">
                <Reveal as="li" variant="crate" delay={0.25}>
                  <span className="disc-mark" aria-hidden="true"></span>
                  <a href="/assets/pampam-bio.txt" download>
                    Short bio <small>TXT</small>
                  </a>
                </Reveal>
                <Reveal as="li" variant="crate" delay={0.33}>
                  <span className="disc-mark" aria-hidden="true"></span>
                  <a href="/assets/pampam-live.jpg" download>
                    Booth photo <small>JPG</small>
                  </a>
                </Reveal>
                <Reveal as="li" variant="crate" delay={0.41}>
                  <span className="disc-mark" aria-hidden="true"></span>
                  <a href="/assets/elp-no-bg.png" download>
                    Logo, transparent background <small>PNG</small>
                  </a>
                </Reveal>
                <Reveal as="li" variant="crate" delay={0.49}>
                  <span className="disc-mark" aria-hidden="true"></span>
                  <a href="/assets/elp-logo.png" download>
                    Logo, black background <small>PNG</small>
                  </a>
                </Reveal>
              </ul>
              <p className="detail-note">A live clip is pending.</p>
              <div className="detail-actions">
                <a
                  className="button button-red"
                  href="/assets/pampam-preview-press-kit.zip"
                  download
                >
                  Download preview kit
                </a>
                <Link className="button button-outline" href="/#booking">
                  Book PamPam
                </Link>
              </div>
            </Reveal>
            <Reveal as="figure" className="press-board" variant="stamp" delay={0.15}>
              <Image
                src={logo}
                alt="Everybody Loves PamPam logo in white, black and red"
                sizes="(max-width: 670px) 100vw, 475px"
                loading="eager"
                fetchPriority="high"
              />
              <Image
                src={pampamLive}
                alt="DJ PamPam at a live set"
                sizes="(max-width: 670px) 100vw, 475px"
              />
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </PageTransition>
  );
}
