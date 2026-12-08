// Static image imports: next/image reads their intrinsic width/height.
// The files stay in public/assets so the press downloads keep their URLs.
import pampamLive from "../../public/assets/pampam-live.jpg";
import logo from "../../public/assets/elp-no-bg.png";
import logoOnBlack from "../../public/assets/elp-logo.png";

export { pampamLive, logo, logoOnBlack };

/** Gallery photo files, keyed by the ids in src/content/site.ts. */
export const galleryImages: Record<string, typeof pampamLive> = {
  "booth-1": pampamLive,
};
