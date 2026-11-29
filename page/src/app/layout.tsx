import type { Metadata, Viewport } from "next";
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
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
