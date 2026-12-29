"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export const CONSENT_STORAGE_KEY = "wxa-cookie-consent";

export function applyConsent(choice) {
  const granted = choice === "accepted";
  const value = granted ? "granted" : "denied";
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("consent", "update", {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
    functionality_storage: "granted",
    personalization_storage: value,
    security_storage: "granted",
  });
  window.dataLayer.push({ event: "cookie_consent_update", cookie_consent: choice });
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored = null;
    try { stored = window.localStorage.getItem(CONSENT_STORAGE_KEY); } catch {}
    if (stored !== "accepted" && stored !== "rejected") setVisible(true);
    const open = () => setVisible(true);
    window.addEventListener("wxa-open-cookie-settings", open);
    return () => window.removeEventListener("wxa-open-cookie-settings", open);
  }, []);

  const choose = (choice) => {
    try { window.localStorage.setItem(CONSENT_STORAGE_KEY, choice); } catch {}
    applyConsent(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <section
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-3xl rounded-2xl border border-neutral-200 bg-white p-5 text-neutral-800 shadow-2xl sm:inset-x-6 sm:bottom-6"
    >
      <h2 className="text-lg font-bold text-neutral-900">We value your privacy</h2>
      <p className="mt-2 text-sm leading-6">
        We use necessary storage to run this site. With your consent, we also use Google Analytics and Google Ads cookies to measure visits and advertising. Analytics and advertising cookies stay off unless you accept. Read our{" "}
        <Link href="/cookie-policy" className="font-medium text-orange-700 underline">Cookie Policy</Link>{" "}and{" "}
        <Link href="/privacy-policy" className="font-medium text-orange-700 underline">Privacy Policy</Link>.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose("accepted")} className="rounded-full bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700">
          Accept all
        </button>
        <button type="button" onClick={() => choose("rejected")} className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-neutral-800 hover:bg-neutral-100">
          Reject non-essential
        </button>
      </div>
    </section>
  );
}
