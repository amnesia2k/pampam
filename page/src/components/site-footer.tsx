import { Brand } from "@/components/brand";
import { Chant } from "@/components/chant";
import { socials } from "@/content/site";

/** Shared footer: crowd chant + brand line. */
export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer className="footer">
      <div className="wrap footer-chant">
        <Chant />
      </div>
      <div className="wrap footer-inner">
        <Brand href={home ? "#" : "/"} />
        <p>
          DJ PamPam <span className="disc-mark" aria-hidden="true"></span> Lagos, Nigeria
        </p>
        <div className="footer-links">
          {socials.map((social) => (
            <a href={social.href} key={social.label}>
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
