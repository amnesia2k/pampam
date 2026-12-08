"use client";

import { useEffect, useLayoutEffect, ViewTransition, type ViewTransitionInstance } from "react";
import {
  closeSheet,
  listenForClicks,
  moveHome,
  openSheet,
  restoreHomeScroll,
} from "@/components/transitions/page-morph";

type Instance = Parameters<typeof openSheet>[0];
const asInstance = (instance: ViewTransitionInstance) => instance as Instance;

/**
 * Wraps each page.tsx (not the layout: layouts persist, so they never enter
 * or exit). Detail pages pass their `path`; they open out of the button that
 * was pressed and close back into it. The home page sinks/rises behind them.
 * See transitions/page-morph.ts.
 */
export function PageTransition({ path, children }: { path?: string; children: React.ReactNode }) {
  useEffect(listenForClicks, []);
  // Coming back to home: jump to where the visitor was before the page paints.
  useLayoutEffect(() => {
    if (!path) restoreHomeScroll();
  }, [path]);
  const role = path ? "page-sheet" : "page-under";

  return (
    <ViewTransition
      enter={role}
      exit={role}
      default="none"
      onEnter={(instance) =>
        path ? openSheet(asInstance(instance), path) : moveHome(asInstance(instance), "new")
      }
      onExit={(instance) =>
        path ? closeSheet(asInstance(instance), path) : moveHome(asInstance(instance), "old")
      }
    >
      <div className="page-shell">{children}</div>
    </ViewTransition>
  );
}
