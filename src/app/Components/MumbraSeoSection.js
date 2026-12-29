import Link from "next/link";
import whyChooseData from "../../data/WhyChooseData";
import { mumbraMarketingFaqs, mumbraWebsiteFaqs } from "../../data/mumbraSeo";

const content = {
  website: {
    heading: "Website Design & Development in Mumbra — Prices, Reviews & FAQs",
    intro: "Looking for a website designer in Mumbra? WebXArtist builds fast, mobile-friendly business websites for shops, clinics, classes, restaurants, real-estate and service businesses in Mumbra, Kausa, Amrut Nagar, Shilphata and nearby Thane areas — with WhatsApp enquiries, Google Maps, local SEO and clear pricing.",
    prices: [["Basic Website", "₹12,000", "4–5 pages, responsive design, contact form, WhatsApp integration and basic SEO."], ["Business Website", "₹25,000", "Up to 10 custom pages, CMS, advanced SEO, Analytics, Search Console and 1 month support."], ["eCommerce / Enterprise", "₹1,00,000+", "Online store or custom web application with payment gateway, inventory and order management."]],
    priceAnchor: "/pricing#website-pricing",
    faqs: mumbraWebsiteFaqs,
    links: [["Digital marketing in Mumbra", "/locations/mumbra"], ["Website pricing", "/pricing#website-pricing"], ["Digital marketing pricing", "/pricing#digital-marketing-pricing"], ["SEO services in Mumbra", "/services/seo/mumbra"], ["Google Ads in Mumbra", "/services/google-ads/mumbra"], ["Contact WebXArtist", "/contact"]],
  },
  marketing: {
    heading: "Digital Marketing in Mumbra — Prices, Reviews & FAQs",
    intro: "WebXArtist helps Mumbra businesses get found and get enquiries with Google Business Profile optimisation, local SEO, Google Ads, Meta Ads and social media management — built around a fast website and clear monthly reporting.",
    prices: [["Google Business Profile", "₹7,999", "One-time setup and optimisation for Google Search and Google Maps visibility."], ["Google / Meta Ads", "₹8,000/mo", "Campaign setup, ad management, conversion tracking and monthly reporting. Ad spend is separate."], ["Social Media Management", "₹8,000/mo", "Content planning, posts, reels, captions, hashtags and monthly performance reporting."]],
    priceAnchor: "/pricing#digital-marketing-pricing",
    faqs: mumbraMarketingFaqs,
    links: [["Website development in Mumbra", "/services/website-development/mumbra"], ["Digital marketing pricing", "/pricing#digital-marketing-pricing"], ["Website pricing", "/pricing#website-pricing"], ["SEO services in Mumbra", "/services/seo/mumbra"], ["Google Ads in Mumbra", "/services/google-ads/mumbra"], ["Contact WebXArtist", "/contact"]],
  },
};

export default function MumbraSeoSection({ variant = "website" }) {
  const c = content[variant] || content.website;
  const reviews = (whyChooseData.testimonials || []).slice(0, 3);
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-slate-900">{c.heading}</h2>
        <p className="mt-4 max-w-3xl text-slate-600">{c.intro}</p>
        <h3 className="mt-10 text-2xl font-semibold text-slate-900">Transparent pricing</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {c.prices.map(([name, price, text]) => (
            <article key={name} className="rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h4 className="font-semibold text-slate-900">{name}</h4>
              <p className="mt-2 text-2xl font-bold text-indigo-600">{price}</p>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-slate-600">Compare full packages on our <Link className="font-semibold text-indigo-600 underline" href={c.priceAnchor}>pricing page</Link> or <Link className="font-semibold text-indigo-600 underline" href="/contact">ask for a free quote</Link>.</p>
        <h3 className="mt-12 text-2xl font-semibold text-slate-900">What clients say about WebXArtist</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <blockquote key={r.name} className="rounded-2xl bg-slate-50 p-6">
              <p className="text-slate-700">“{r.review}”</p>
              <footer className="mt-4 font-semibold text-slate-900">{r.name}<span className="block text-sm font-normal text-slate-500">{r.company}</span></footer>
            </blockquote>
          ))}
        </div>
        <h3 className="mt-12 text-2xl font-semibold text-slate-900">Frequently asked questions</h3>
        <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {c.faqs.map((f) => (
            <details key={f.question} className="p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.question}</summary>
              <p className="mt-2 text-slate-600">{f.answer}</p>
            </details>
          ))}
        </div>
        <nav aria-label="Related Mumbra services" className="mt-10 flex flex-wrap gap-3">
          {c.links.map(([label, href]) => (<Link key={href + label} href={href} className="rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50">{label}</Link>))}
        </nav>
      </div>
    </section>
  );
}

export function MumbraSchema({ variant = "website" }) {
  const web = variant === "website";
  const faqs = web ? mumbraWebsiteFaqs : mumbraMarketingFaqs;
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: web ? "Website Design & Development in Mumbra" : "Digital Marketing in Mumbra",
      provider: { "@type": "Organization", name: "WebXArtist", url: "https://www.webxartist.com" },
      areaServed: { "@type": "Place", name: "Mumbra" },
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: web ? "12000" : "7999",
        url: web
          ? "https://www.webxartist.com/pricing#website-pricing"
          : "https://www.webxartist.com/pricing#digital-marketing-pricing",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
