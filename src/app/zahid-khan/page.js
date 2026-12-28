import Image from "next/image";
import Link from "next/link";

const SITE = "https://www.webxartist.com";
const PAGE_URL = SITE + "/zahid-khan";
const PHOTO = SITE + "/founder.jpg";
const INSTAGRAM = "https://www.instagram.com/zahidkhan.x08/";

export const metadata = {
  title: "Zahid Khan (Khan Zahid) | Founder of WebXArtist Institute & Agency",
  description:
    "Zahid Khan, also known as Khan Zahid, is the founder of WebXArtist Institute & Agency and a digital creator from Mumbai. A Mumbai University graduate passionate about helping youngsters build a better world.",
  keywords: [
    "Zahid Khan", "Khan Zahid", "Zahid Khan WebXArtist",
    "Khan Zahid WebXArtist", "founder of WebXArtist",
    "WebXArtist Institute founder", "digital creator Mumbai",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Zahid Khan (Khan Zahid) | Founder of WebXArtist",
    description:
      "Founder of WebXArtist Institute & Agency, digital creator, Mumbai University graduate, born in Mumbai.",
    url: PAGE_URL,
    siteName: "WebXArtist",
    type: "profile",
    images: [{ url: PHOTO, width: 640, height: 640, alt: "Zahid Khan (Khan Zahid), founder of WebXArtist" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zahid Khan (Khan Zahid) | Founder of WebXArtist",
    description: "Founder of WebXArtist Institute & Agency and digital creator from Mumbai.",
    images: [PHOTO],
  },
};

const faqs = [
  {
    q: "Who is Zahid Khan?",
    a: "Zahid Khan is the founder of WebXArtist Institute & Agency and a digital creator. Born in Mumbai and a graduate of Mumbai University, he is passionate about helping youngsters build a better world.",
  },
  {
    q: "Is Khan Zahid the same person as Zahid Khan?",
    a: "Yes. Khan Zahid is an alternate name for Zahid Khan, the founder of WebXArtist Institute & Agency.",
  },
  {
    q: "Who founded WebXArtist Institute & Agency?",
    a: "WebXArtist Institute & Agency was founded by Zahid Khan (Khan Zahid).",
  },
  {
    q: "Where is Zahid Khan from and where did he study?",
    a: "Zahid Khan was born in Mumbai, India, and graduated from Mumbai University.",
  },
  {
    q: "What is Zahid Khan passionate about?",
    a: "Zahid Khan is passionate about helping youngsters build a better world, which is at the heart of his work as founder of WebXArtist Institute & Agency and as a digital creator.",
  },
  {
    q: "What is Zahid Khan's Instagram?",
    a: "Zahid Khan is on Instagram as @zahidkhan.x08 (https://www.instagram.com/zahidkhan.x08/).",
  },
];

const person = {
  "@type": "Person",
  "@id": PAGE_URL + "#person",
  name: "Zahid Khan",
  alternateName: "Khan Zahid",
  url: PAGE_URL,
  image: PHOTO,
  jobTitle: "Founder, WebXArtist Institute & Agency",
  description:
    "Zahid Khan (Khan Zahid) is the founder of WebXArtist Institute & Agency and a digital creator, passionate about helping youngsters build a better world.",
  birthPlace: { "@type": "Place", name: "Mumbai, India" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Mumbai University" },
  worksFor: {
    "@type": "Organization",
    name: "WebXArtist Institute & Agency",
    url: SITE,
  },
  sameAs: [INSTAGRAM],
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": PAGE_URL + "#profilepage",
      url: PAGE_URL,
      name: "Zahid Khan (Khan Zahid) | Founder of WebXArtist",
      mainEntity: { "@id": PAGE_URL + "#person" },
      about: { "@id": PAGE_URL + "#person" },
    },
    person,
    {
      "@type": "FAQPage",
      "@id": PAGE_URL + "#faq",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const facts = [
  ["Name", "Zahid Khan (also known as Khan Zahid)"],
  ["Role", "Founder, WebXArtist Institute & Agency"],
  ["Also", "Digital creator"],
  ["Born", "Mumbai, India"],
  ["Education", "Graduated from Mumbai University"],
  ["Instagram", "@zahidkhan.x08"],
];

export default function ZahidKhanPage() {
  return (
    <main style={{ background: "#05081a", color: "#e8eaf6", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "140px 24px 24px" }}>
        <p style={{ color: "#ff7a1a", letterSpacing: 2, fontWeight: 700, fontSize: 13 }}>
          FOUNDER PROFILE
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center", marginTop: 16 }}>
          <Image
            src="/founder.jpg"
            alt="Zahid Khan (Khan Zahid), founder of WebXArtist Institute & Agency"
            width={320}
            height={320}
            priority
            style={{ borderRadius: 24, objectFit: "cover", maxWidth: "100%", height: "auto" }}
          />
          <div style={{ flex: "1 1 320px", minWidth: 280 }}>
            <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", lineHeight: 1.05, margin: "0 0 12px" }}>
              Zahid Khan
            </h1>
            <p style={{ fontSize: 20, color: "#b9bedd", margin: "0 0 16px" }}>
              Also known as <strong style={{ color: "#fff" }}>Khan Zahid</strong> — founder of{" "}
              <strong style={{ color: "#fff" }}>WebXArtist Institute &amp; Agency</strong> and a digital creator.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "#c9cdea" }}>
              Born in Mumbai and a graduate of Mumbai University, Zahid Khan is passionate
              about helping youngsters build a better world. Through WebXArtist, he works to
              give young people practical digital skills and a path into creative careers.
            </p>
            <p style={{ marginTop: 24, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer"
                 style={{ background: "#ff7a1a", color: "#fff", padding: "12px 22px", borderRadius: 999, fontWeight: 700, textDecoration: "none" }}>
                Instagram @zahidkhan.x08
              </a>
              <Link href="/about"
                 style={{ border: "1px solid #3a4070", color: "#e8eaf6", padding: "12px 22px", borderRadius: 999, fontWeight: 600, textDecoration: "none" }}>
                About WebXArtist
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "24px" }}>
        <h2 style={{ fontSize: 30, marginBottom: 16 }}>About Zahid Khan (Khan Zahid)</h2>
        <p style={{ fontSize: 17, lineHeight: 1.8, color: "#c9cdea", maxWidth: 820 }}>
          Zahid Khan — also known as Khan Zahid — is the founder of WebXArtist Institute
          &amp; Agency. As a digital creator, he believes young people can build a better
          world when they are given the right skills, guidance and opportunities. That
          belief shapes WebXArtist: an institute and agency in Mumbai helping youngsters
          learn, create and grow in the digital world.
        </p>
        <dl style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginTop: 32 }}>
          {facts.map(([label, value]) => (
            <div key={label} style={{ background: "#0b1030", border: "1px solid #1d2350", borderRadius: 16, padding: 20 }}>
              <dt style={{ color: "#ff7a1a", fontWeight: 700, fontSize: 13, letterSpacing: 1 }}>{label.toUpperCase()}</dt>
              <dd style={{ margin: "8px 0 0", fontSize: 16, lineHeight: 1.5 }}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 80px" }}>
        <h2 style={{ fontSize: 30, marginBottom: 20 }}>Frequently asked questions</h2>
        {faqs.map((f) => (
          <div key={f.q} style={{ borderTop: "1px solid #1d2350", padding: "20px 0" }}>
            <h3 style={{ fontSize: 19, margin: "0 0 8px" }}>{f.q}</h3>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: "#c9cdea", maxWidth: 820 }}>{f.a}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
