// Static site content, shaped like the future Sanity documents so swapping
// the data source later does not change the components that read it.

export type Genre = string;

export type Mix = {
  title: string;
  /** Audio file served from /public. */
  src: string;
  /** Optional link to the full set (SoundCloud, Mixcloud, YouTube...). */
  fullMixUrl?: string;
};

export type SocialLink = { label: string; href: string };

export const genres: Genre[] = ["Afrobeats", "Amapiano", "Afro-house", "Street-pop"];

export const featuredMix: Mix = {
  title: "test beat",
  src: "/assets/player-demo.wav",
  fullMixUrl: "",
};

/** Homepage sections as a record tracklist: Side A, then Side B. */
export type Track = { id: string; code: string; label: string };

export const tracks: Track[] = [
  { id: "shows", code: "A1", label: "Shows" },
  { id: "gallery", code: "A2", label: "Gallery" },
  { id: "mixes", code: "A3", label: "DJ’s Corner" },
  { id: "about", code: "B1", label: "About" },
  { id: "booking", code: "B2", label: "Book PamPam" },
  { id: "newsletter", code: "B3", label: "Guestlist" },
];

export function trackCode(id: string) {
  return tracks.find((track) => track.id === id)?.code ?? "";
}

export type Show = {
  /** Display date, or null while the next date is unannounced. */
  date: string | null;
  venue: string;
};

export const nextShow: Show = { date: null, venue: "Lagos, venue TBA" };

export type Photo = { id: string; alt: string; caption: string };

/** Gallery photos (image files are mapped in src/lib/images.ts). */
export const gallery: Photo[] = [
  { id: "booth-1", alt: "DJ PamPam behind the decks", caption: "PamPam at the decks" },
];

export const socials: SocialLink[] = [
  { label: "TikTok", href: "https://www.tiktok.com/@everybodylovespampam" },
];
