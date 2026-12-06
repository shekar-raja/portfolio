"use client";

import { useEffect } from "react";

type SwarmApi = { stop: (reveal?: boolean) => void };

/** The floating "Rebuild this page" button(s) the swarm script mounts on <body>. */
function swarmButtons(): HTMLElement[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>("body > [data-swarm-ignore]"),
  ).filter((el) => el.shadowRoot);
}

// Buttons detached while away from /resume, re-attached on return. The script
// keeps its own reference and won't mount a second one, so we hand it back.
let parked: HTMLElement[] = [];

/**
 * The swarm script is loaded by /resume, but client-side navigation keeps it
 * alive afterwards. On leaving /resume, stop any running rebuild and detach
 * the floating button so it can't appear or run on other pages.
 */
export function SwarmRouteGuard() {
  useEffect(() => {
    for (const el of parked) document.body.appendChild(el);
    parked = [];
    return () => {
      const api = (window as unknown as { SwarmCursors?: SwarmApi }).SwarmCursors;
      try {
        api?.stop(false);
      } catch {
        // script not loaded yet, nothing to stop
      }
      parked = swarmButtons();
      for (const el of parked) el.remove();
    };
  }, []);
  return null;
}
