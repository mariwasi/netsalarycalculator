"use client";

import { useEffect, useState } from "react";
import { COOKIE_CONSENT_KEY } from "@/lib/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Cookie banner (Italian). Shown once, only while the visitor has not
 * chosen yet: the choice is stored in localStorage under `sn_cookie_consent`
 * ("true" / "false"), the same key the privacy draft names.
 *
 * Accepting flips Consent Mode to granted, so GA4 starts counting from
 * that moment. Declining leaves analytics storage denied (the default set
 * by the GA snippet) and no analytics cookie is written.
 */
export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(COOKIE_CONSENT_KEY) === null) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  // Tell the page when the banner is up so floating pills (help bubble,
  // editorial "Ciao!" card) can lift above it instead of hiding behind it.
  useEffect(() => {
    if (visible) {
      document.documentElement.dataset.cookieBanner = "visible";
    } else {
      delete document.documentElement.dataset.cookieBanner;
    }
  }, [visible]);

  function choose(granted: boolean) {
    try {
      window.localStorage.setItem(
        COOKIE_CONSENT_KEY,
        granted ? "true" : "false",
      );
    } catch {
      // Storage unavailable (e.g. private mode): the choice applies to
      // this visit only, and the banner shows again next visit.
    }
    if (granted) {
      window.gtag?.("consent", "update", { analytics_storage: "granted" });
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Informativa sui cookie"
      className="fixed inset-x-0 bottom-0 z-[60] border-t-2 border-lime bg-forest text-white shadow-[0_-4px_24px_rgba(0,0,0,0.25)]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
        <p className="text-sm leading-relaxed">
          Usiamo Google Analytics per capire come viene usato il sito. Senza
          il tuo consenso non salviamo cookie di analisi.
        </p>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => choose(false)}
            className="rounded-full border border-white/70 px-5 py-2 text-sm font-bold text-white transition hover:border-lime hover:text-lime"
          >
            Rifiuta
          </button>
          <button
            type="button"
            onClick={() => choose(true)}
            className="rounded-full bg-lime px-5 py-2 text-sm font-bold text-forest transition hover:brightness-110"
          >
            Accetta
          </button>
        </div>
      </div>
    </div>
  );
}
