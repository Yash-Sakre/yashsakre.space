"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Starts every new page at the top. Next only scrolls on navigation when
 * the new page isn't already in view, so without this, moving between
 * pages mid-scroll (e.g. project → next project) keeps the old position.
 *
 * Left alone: the first load, links to a section (`/#work`), and
 * back/forward, where the browser restores the previous position.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const firstRender = useRef(true);
  const fromHistory = useRef(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onPopState = () => {
      fromHistory.current = true;
      // A back/forward within the same page never changes the pathname, so
      // don't let the flag outlive this navigation.
      clearTimeout(timer);
      timer = setTimeout(() => (fromHistory.current = false), 1000);
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
      clearTimeout(timer);
    };
  }, []);

  // Layout effect: jump before the new page paints, so there's no flash of
  // the old scroll position.
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
