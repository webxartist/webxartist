import Link from "next/link";

export const LEGAL_UPDATED = "29 December 2026";
export const CONTACT_EMAIL = "webxartist@gmail.com";
export const CONTACT_PHONE = "+91 95943 78606";
export const BUSINESS_ADDRESS =
  "Shanti Nagar Society, Kausa, Mumbra, Thane, Maharashtra 400612, India";

const links = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms"],
  ["Refund & Cancellation Policy", "/refund-policy"],
  ["Cookie Policy", "/cookie-policy"],
];

export default function LegalPage({ title, intro, sections }) {
  return (
    <main className="bg-white text-neutral-800">
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-600">WebXArtist</p>
        <h1 className="mt-3 text-4xl font-bold text-neutral-900 sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-neutral-500">Last updated: {LEGAL_UPDATED}</p>
        <p className="mt-6 text-lg leading-8">{intro}</p>
        <nav aria-label="Legal pages" className="mt-8 flex flex-wrap gap-3">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium hover:border-orange-600 hover:text-orange-700">
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold text-neutral-900">{section.heading}</h2>
              {(section.paragraphs || []).map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-7">{paragraph}</p>
              ))}
              {section.list ? (
                <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
                  {section.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : null}
            </section>
          ))}
          <section>
            <h2 className="text-2xl font-bold text-neutral-900">Contact us</h2>
            <p className="mt-3 leading-7">
              WebXArtist, {BUSINESS_ADDRESS}. Email{" "}
              <a className="font-medium text-orange-700 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{" "}
              or call <a className="font-medium text-orange-700 underline" href="tel:+919594378606">{CONTACT_PHONE}</a>.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
