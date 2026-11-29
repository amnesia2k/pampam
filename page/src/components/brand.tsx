import Image from "next/image";
import Link from "next/link";
import { logo } from "@/lib/images";

// Site logo link used in headers and footers.
export function Brand({ href = "/" }: { href?: string }) {
  const image = <Image src={logo} alt="" sizes="96px" />;

  // Same-page links ("#") stay plain anchors; routes use next/link.
  if (href.startsWith("#")) {
    return (
      <a className="brand" href={href} aria-label="DJ PamPam home">
        {image}
      </a>
    );
  }

  return (
    <Link className="brand" href={href} aria-label="DJ PamPam home">
      {image}
    </Link>
  );
}
