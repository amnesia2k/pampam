import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "@/components/booking-form";
import { GallerySheet } from "@/components/gallery-sheet";
import { GenreTicker } from "@/components/genre-ticker";
import { InkPhoto } from "@/components/ink-photo";
import { Marker } from "@/components/marker";
import { MixPlayer } from "@/components/mix-player";
import { PageTransition } from "@/components/page-transition";
import { SideFlip } from "@/components/side-flip";
import { SignupForm } from "@/components/signup-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SplitFlap } from "@/components/split-flap";
import { featuredMix, gallery, genres, nextShow, socials, trackCode } from "@/content/site";
import { logo, pampamLive } from "@/lib/images";
import { Reveal } from "@/motion/reveal";

/** Section kicker with its tracklist code, e.g. "A1 · Shows & tickets". */
function Kicker({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p className="eyebrow section-kicker">
      <span className="track-code">{trackCode(id)}</span>
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <PageTransition>
      <SiteHeader />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="disc-mark" aria-hidden="true"></span> DJ PamPam{" "}
                <span className="disc-mark" aria-hidden="true"></span> Lagos, NG
              </p>
              <h1 id="hero-title">
                <Image
                  src={logo}
                  alt="Everybody Loves PamPam"
                  sizes="(max-width: 670px) 90vw, (max-width: 1000px) 52vw, 620px"
                  loading="eager"
                  fetchPriority="high"
                />
              </h1>
              <p className="hero-description">
                Find the next set, catch up on nights you missed, and hear what’s
                in rotation.
              </p>
              <div className="hero-actions">
                <a className="button button-red" href="#shows">
                  See upcoming shows
                </a>
                <a className="button button-outline" href="#mixes">
                  <span className="play-icon" aria-hidden="true"></span> DJ’s Corner
                </a>
              </div>
            </div>
            <figure className="hero-image">
              <Image
                src={pampamLive}
                alt="DJ PamPam in a red plaid shirt, reaching for his laptop during a set"
                sizes="(max-width: 670px) 100vw, 62vw"
                loading="eager"
                fetchPriority="high"
              />
              <span className="edge edge-top" aria-hidden="true"></span>
              <span className="edge edge-bottom" aria-hidden="true"></span>
            </figure>
          </div>
        </section>

        <GenreTicker items={genres} />

        <div className="quick-links">
          <div className="wrap quick-inner">
            <a href="#shows">
              <span className="disc-mark" aria-hidden="true"></span> Upcoming Shows
            </a>
            <a href="#gallery">
              <span className="disc-mark" aria-hidden="true"></span> From the Booth
            </a>
            <a href="#mixes">
              <span className="disc-mark" aria-hidden="true"></span> On Rotation
            </a>
          </div>
        </div>

        <section className="section shows" id="shows" aria-labelledby="shows-title">
          <div className="wrap shows-layout">
            <Reveal>
              <Kicker id="shows">Shows &amp; tickets</Kicker>
              <h2 id="shows-title">
                Catch me
                <br /> live<span>.</span>
              </h2>
            </Reveal>
            <Reveal className="ticket-stack" variant="stamp" delay={0.1}>
              <div className="ticket">
                <div className="ticket-copy">
                  <p className="eyebrow">Upcoming dates</p>
                  <h3>
                    Next date <SplitFlap text={nextShow.date ?? "TBA"} />
                  </h3>
                  <p>Get the next show announcement in your inbox.</p>
                </div>
                <div className="ticket-action">
                  <a className="button button-light" href="#newsletter">
                    Get show alerts
                  </a>
                </div>
              </div>
              <Link
                className="button button-outline ticket-preview"
                href="/show"
              >
                Preview a show &amp; tickets
              </Link>
            </Reveal>
          </div>
        </section>

        <section className="section gallery" id="gallery" aria-labelledby="gallery-title">
          <div className="wrap gallery-layout">
            <Reveal className="gallery-copy">
              <Kicker id="gallery">Show gallery</Kicker>
              <h2 id="gallery-title">
                From
                <br /> the booth<span>.</span>
              </h2>
              <p>Go back to the booth with photos and highlights from PamPam’s sets.</p>
              <Link className="button button-outline" href="/recap">
                Open the show recap
              </Link>
            </Reveal>
            <GallerySheet photos={gallery} />
          </div>
        </section>

        <section className="section mixes" id="mixes" aria-labelledby="mixes-title">
          <div className="wrap mixes-layout">
            <MixPlayer />
            <Reveal className="mix-copy">
              <Kicker id="mixes">DJ’s Corner</Kicker>
              <h2 id="mixes-title">
                On
                <br /> rotation<span>.</span>
              </h2>
              <p className="mix-caption">
                <span className="disc-mark" aria-hidden="true"></span> Player demo
              </p>
              <p>
                Tap the record to hear an original test beat. PamPam’s first recorded
                snippet is coming soon.
              </p>
              <p className="mix-hint">Paused? Scroll to scratch the record.</p>
              {featuredMix.fullMixUrl ? (
                <a className="button button-outline" id="mix-full" href={featuredMix.fullMixUrl}>
                  Listen to the full set
                </a>
              ) : null}
              {socials.map((social) => (
                <a className="button button-outline" href={social.href} key={social.label}>
                  Find PamPam on {social.label}
                </a>
              ))}
            </Reveal>
          </div>
        </section>

        <SideFlip />

        <section className="section behind" id="about" aria-labelledby="about-title">
          <div className="wrap behind-layout">
            <InkPhoto className="behind-photo">
              <Image
                src={pampamLive}
                alt="Portrait of DJ PamPam at the booth"
                sizes="(max-width: 1000px) 100vw, 50vw"
              />
            </InkPhoto>
            <Reveal delay={0.1}>
              <Kicker id="about">About DJ PamPam</Kicker>
              <h2 id="about-title">
                Behind
                <br /> the decks<span>.</span>
              </h2>
              <p>
                DJ PamPam is a <Marker>Lagos-based DJ</Marker> and the artist behind
                Everybody Loves PamPam. This is where he shares{" "}
                <Marker>what he’s playing</Marker>, where he’s playing next, and what
                went down in the booth.
              </p>
              <Link className="button button-outline" href="/recap">
                See him at the decks
              </Link>
            </Reveal>
          </div>
        </section>

        <section className="section booking" id="booking" aria-labelledby="booking-title">
          <div className="wrap booking-layout">
            <Reveal className="booking-copy">
              <Kicker id="booking">Booking inquiries</Kicker>
              <h2 id="booking-title">
                Book
                <br /> PamPam<span>.</span>
              </h2>
              <p>
                Planning a club night, festival, private party, or brand event? Tell
                PamPam what you have in mind.
              </p>
              <Link
                className="button button-outline press-link"
                href="/press"
              >
                Press kit
              </Link>
            </Reveal>
            <BookingForm />
          </div>
        </section>

        <section className="section newsletter" id="newsletter" aria-labelledby="newsletter-title">
          <div className="wrap newsletter-layout">
            <Reveal>
              <Kicker id="newsletter">PamPam’s mailing list</Kicker>
              <h2 id="newsletter-title">
                Get on the
                <br /> guestlist<span>.</span>
              </h2>
              <p>Get early word on the next show and when tickets drop.</p>
            </Reveal>
            <SignupForm />
          </div>
        </section>
      </main>

      <SiteFooter home />
    </PageTransition>
  );
}
