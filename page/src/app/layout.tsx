import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { AudioProvider } from "@/components/audio/audio-provider";
import { NowPlaying } from "@/components/audio/now-playing";
import { INTRO_SCRIPT } from "@/components/opening/intro-script";
import { Opening } from "@/components/opening/opening";
import { ScrollToTop } from "@/components/scroll-to-top";
import { featuredMix } from "@/content/site";
import { BPM } from "@/motion/beat";
import { MotionProvider } from "@/motion/motion-provider";
import "./site.css";

export const metadata: Metadata = {
  title: "Everybody Loves PamPam | Lagos DJ",
  description:
    "The home of Lagos DJ PamPam. Find upcoming shows, photos from the booth and mixtape snippets.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#100e0e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // --bpm drives every looping CSS animation (see site.css :root).
    // suppressHydrationWarning: the intro script sets data-intro before React loads.
    <html lang="en" style={{ "--bpm": BPM } as CSSProperties} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <MotionProvider>
          {/* Audio lives in the layout so the mix keeps playing across pages. */}
          <AudioProvider mix={featuredMix}>
            <Opening />
            {children}
            <NowPlaying />
            <ScrollToTop />
          </AudioProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
