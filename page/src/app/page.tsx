import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "@/components/booking-form";
import { Brand } from "@/components/brand";
import { GalleryPhoto } from "@/components/gallery-photo";
import { MixPlayer } from "@/components/mix-player";
import { SignupForm } from "@/components/signup-form";
import { SiteHeader } from "@/components/site-header";
import { logo, pampamLive } from "@/lib/images";

export default function Home() {
  return (
    <>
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
            <div>
              <p className="eyebrow section-kicker">Shows &amp; tickets</p>
              <h2 id="shows-title">
                Catch me
                <br /> live<span>.</span>
              </h2>
            </div>
            <div className="ticket-stack">
              <div className="ticket">
                <div className="ticket-copy">
                  <p className="eyebrow">Upcoming dates</p>
                  <h3>Next date TBA</h3>
                  <p>Get the next show announcement in your inbox.</p>
                </div>
                <div className="ticket-action">
                  <a className="button button-light" href="#newsletter">
                    Get show alerts
                  </a>
                </div>
              </div>
              <Link className="button button-outline ticket-preview" href="/show">
                Preview a show &amp; tickets
              </Link>
            </div>
          </div>
        </section>

        <section className="section gallery" id="gallery" aria-labelledby="gallery-title">
          <div className="wrap gallery-layout">
            <div className="gallery-copy">
              <p className="eyebrow section-kicker">Show gallery</p>
              <h2 id="gallery-title">
                From
                <br /> the booth<span>.</span>
              </h2>
              <p>Go back to the booth with photos and highlights from PamPam’s sets.</p>
              <Link className="button button-outline" href="/recap">
                Open the show recap
              </Link>
            </div>
            <GalleryPhoto />
          </div>
        </section>

        <section className="section mixes" id="mixes" aria-labelledby="mixes-title">
          <div className="wrap mixes-layout">
            <MixPlayer />
            <div className="mix-copy">
              <p className="eyebrow section-kicker">DJ’s Corner</p>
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
              <a className="button button-outline" id="mix-full" hidden>
                Listen to the full set
              </a>
              <a
                className="button button-outline"
                href="https://www.tiktok.com/@everybodylovespampam"
              >
                Find PamPam on TikTok
              </a>
            </div>
          </div>
        </section>

        <section className="section behind" id="about" aria-labelledby="about-title">
          <div className="wrap behind-layout">
            <div className="behind-photo">
              <Image
                src={pampamLive}
                alt="Portrait of DJ PamPam at the booth"
                sizes="(max-width: 1000px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="eyebrow section-kicker">About DJ PamPam</p>
              <h2 id="about-title">
                Behind
                <br /> the decks<span>.</span>
              </h2>
              <p>
                DJ PamPam is a Lagos-based DJ and the artist behind Everybody Loves
                PamPam. This is where he shares what he’s playing, where he’s playing
                next, and what went down in the booth.
              </p>
              <Link className="button button-outline" href="/recap">
                See him at the decks
              </Link>
            </div>
          </div>
        </section>

        <section className="section booking" id="booking" aria-labelledby="booking-title">
          <div className="wrap booking-layout">
            <div className="booking-copy">
              <p className="eyebrow section-kicker">Booking inquiries</p>
              <h2 id="booking-title">
                Book
                <br /> PamPam<span>.</span>
              </h2>
              <p>
                Planning a club night, festival, private party, or brand event? Tell
                PamPam what you have in mind.
              </p>
              <Link className="button button-outline press-link" href="/press">
                Press kit
              </Link>
            </div>
            <BookingForm />
          </div>
        </section>

        <section className="section newsletter" id="newsletter" aria-labelledby="newsletter-title">
          <div className="wrap newsletter-layout">
            <div>
              <p className="eyebrow">PamPam’s mailing list</p>
              <h2 id="newsletter-title">First in line.</h2>
              <p>Get early word on the next show and when tickets drop.</p>
            </div>
            <SignupForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <Brand href="#" />
          <p>
            DJ PamPam <span className="disc-mark" aria-hidden="true"></span> Lagos,
            Nigeria
          </p>
          <a href="https://www.tiktok.com/@everybodylovespampam">TikTok</a>
        </div>
      </footer>
    </>
  );
}
