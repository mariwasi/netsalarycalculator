import Script from "next/script";
import { COOKIE_CONSENT_KEY, GA_MEASUREMENT_ID } from "@/lib/analytics";

/**
 * GA4 tag with Consent Mode v2.
 *
 * Analytics storage starts DENIED for everyone (GDPR: no analytics cookies
 * before consent). The inline snippet reads the visitor's earlier choice
 * from localStorage BEFORE the config call, so a returning visitor who
 * already accepted is counted from the first page view, while a new
 * visitor stays cookieless until they press "Accetta" in the banner
 * (CookieConsent.tsx updates the consent to granted then).
 *
 * The gtag() shim queues commands in dataLayer, so this is safe whether
 * the external gtag.js loads before or after the inline snippet runs.
 */
export default function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          var storedConsent = null;
          try { storedConsent = window.localStorage.getItem('${COOKIE_CONSENT_KEY}'); } catch (e) {}
          gtag('consent', 'default', { 'analytics_storage': storedConsent === 'true' ? 'granted' : 'denied' });
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
