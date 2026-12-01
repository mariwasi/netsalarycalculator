/**
 * Google Analytics 4 wiring.
 *
 * Property: "Calcolo Stipendio Netto", created 2026-12-01 in the account
 * "StipendioNetto" (maryamshahzadi0261@gmail.com), reporting time zone
 * Europe/Rome, currency EUR. Web stream "StipendioNetto web".
 *
 * The Measurement ID is NOT a secret: it ships in the served HTML, so it
 * lives here as the fallback and can be overridden with the public env var
 * NEXT_PUBLIC_GA_MEASUREMENT_ID (e.g. in the Hostinger panel).
 */
export const GA_MEASUREMENT_ID_FALLBACK = "G-Y4VEQPHHEV";

/** localStorage key for the visitor's analytics choice. The privacy draft
 *  already names this key (`sn_cookie_consent`); values are "true"
 *  (accepted) and "false" (declined), absent = not asked yet. */
export const COOKIE_CONSENT_KEY = "sn_cookie_consent";

export function resolveMeasurementId(envValue: string | undefined): string {
  const raw = envValue?.trim();
  if (raw) return raw;
  return GA_MEASUREMENT_ID_FALLBACK;
}

export const GA_MEASUREMENT_ID = resolveMeasurementId(
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
);
