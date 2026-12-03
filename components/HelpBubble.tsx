"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const TEXT_TAGS = new Set(["A", "BUTTON", "H1", "H2", "H3", "LABEL", "LI", "P", "SPAN", "SUMMARY", "TD", "TH"]);

function coversText(anchor: HTMLAnchorElement) {
  const rect = anchor.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const points: Array<[number, number]> = [
    [rect.left + 4, rect.top + 4],
    [rect.right - 4, rect.top + 4],
    [rect.left + 4, rect.bottom - 4],
    [rect.right - 4, rect.bottom - 4],
    // The bubble is a circle: the corners of its square sit outside it,
    // so also check the centre and the four edge midpoints (on the circle).
    [cx, cy],
    [cx, rect.top + 4],
    [cx, rect.bottom - 4],
    [rect.left + 4, cy],
    [rect.right - 4, cy],
  ];

  return points.some(([x, y]) => {
    if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) return false;
    for (const node of document.elementsFromPoint(x, y)) {
      if (!(node instanceof HTMLElement) || node === anchor || anchor.contains(node)) continue;
      if (!TEXT_TAGS.has(node.tagName)) continue;
      if ((node.innerText || "").trim().length > 0) return true;
    }
    return false;
  });
}

export function HelpBubble() {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const anchor = ref.current;
    if (!anchor) return;
    let frame = 0;

    const place = () => {
      // Below 768px the bubble is in-flow (not floating), so there is
      // nothing to dodge: clear any shift and leave it where it sits.
      if (!window.matchMedia("(min-width: 1024px)").matches) {
        anchor.style.transform = "translateY(0px)";
        return;
      }
      anchor.style.transform = "translateY(0px)";
      let shift = 0;
      for (let step = 0; step < 14; step += 1) {
        if (!coversText(anchor)) break;
        shift += 24;
        anchor.style.transform = `translateY(-${shift}px)`;
      }
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(place);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Layout settles after fonts/images load; re-place then too.
    window.addEventListener("load", schedule);
    if (document.fonts?.ready) {
      document.fonts.ready.then(schedule).catch(() => {});
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
    };
  }, []);

  return (
    <Link
      ref={ref}
      href="/come-si-calcola-stipendio-netto"
      aria-label="Ciao! Hai domande sullo stipendio netto? La guida ti spiega tutto"
      className="help-pill-lift mx-auto mb-6 grid h-12 w-12 place-items-center rounded-full border-[3px] border-white bg-[#C6F24E] text-[26px] text-forest shadow-[0_10px_24px_rgba(0,0,0,0.2)] lg:fixed lg:right-4 lg:bottom-4 lg:z-50 lg:m-0 lg:h-[62px] lg:w-[62px]"
    >
      <span aria-hidden="true">✦</span>
    </Link>
  );
}
