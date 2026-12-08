"use client";

import { usePathname, useRouter } from "next/navigation";
import { cameFromHome, markReturning } from "@/components/transitions/page-morph";

/**
 * Back to the main page. If the visitor came from there, step back in
 * history (so they land where they were on the page); otherwise go home.
 * Either way the page shrinks back into the button that opened it.
 */
export function BackButton() {
  const router = useRouter();
  const pathname = usePathname();

  function goBack() {
    if (cameFromHome(pathname)) {
      markReturning();
      router.back();
    } else {
      router.push("/");
    }
  }

  return (
    <button className="detail-back" type="button" data-morph-to="/" onClick={goBack}>
      <span className="detail-back-arrow" aria-hidden="true" />
      <span className="detail-back-label">Back</span>
    </button>
  );
}
