import LegalPage from "../Components/LegalPage";

export const metadata = {
  title: "Privacy Policy | WebXArtist",
  description: "How WebXArtist collects, uses, shares and protects personal information submitted through webxartist.com.",
  alternates: { canonical: "https://www.webxartist.com/privacy-policy" },
};

const sections = [
  {
    heading: "Who we are",
    paragraphs: [
      "WebXArtist is a website design, development, e-commerce, SEO and digital marketing service based in Thane, Maharashtra, India. This policy explains how we handle personal information when you visit webxartist.com, contact us, request a quote or use our services. We aim to handle personal data in accordance with applicable Indian law, including the Digital Personal Data Protection Act, 2023.",
    ],
  },
  {
    heading: "Information we collect",
    list: [
      "Contact and enquiry details you submit, such as your name, email address, phone or WhatsApp number, business name, service required, budget, website address and message.",
      "Project information you choose to share with us, including business content, images, logins you authorise us to use for a project and feedback.",
      "Payment and invoicing details needed to process a purchase, such as billing name, address, GST details where applicable and transaction references. Card and bank credentials are entered with the payment provider and are not stored by us.",
      "Technical and usage information, such as IP address, device and browser type, pages visited, referring website, approximate location and interactions with our advertisements, collected through cookies and similar technologies where consent is given.",
    ],
  },
  {
    heading: "How we use your information",
    list: [
      "To respond to enquiries, prepare quotations and provide, support and improve our services.",
      "To communicate about a project, invoice, appointment, proposal or service update.",
      "To send marketing messages only where you have asked for them or where permitted by law; you may opt out at any time.",
      "To measure website and advertising performance, prevent fraud and abuse, and keep our website secure.",
      "To meet legal, tax and accounting obligations.",
    ],
  },
  {
    heading: "Cookies, Google Analytics and Google Ads",
    paragraphs: [
      "We use Google Tag Manager, Google Analytics and Google Ads conversion measurement. Non-essential analytics and advertising cookies are set to denied by default through Google Consent Mode and are only enabled after you accept them in our cookie banner. If you reject them, we will not use those cookies for analytics or personalised advertising. See our Cookie Policy for details and to change your choice.",
    ],
  },
  {
    heading: "Sharing information",
    paragraphs: [
      "We do not sell your personal information. We share it only with service providers who help us operate, such as website hosting, email, analytics, advertising, payment and customer-support providers, and only to the extent needed for their work. We may also disclose information where required by law, a court or a government authority, or to protect our legal rights.",
  ],
  },
  {
    heading: "Retention and security",
    paragraphs: [
      "We keep enquiry and project records for as long as needed to provide services, resolve disputes and meet legal or accounting requirements, then delete or anonymise them. We use reasonable technical and organisational measures to protect information, but no internet transmission or storage system can be guaranteed completely secure.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      "You may ask us to access, correct, update or erase your personal information, withdraw consent, or object to or restrict certain processing, subject to legal exceptions. To exercise a right, email webxartist@gmail.com. We may need to verify your identity before acting on a request.",
    ],
  },
  {
    heading: "Children and third-party links",
    paragraphs: [
      "Our services are intended for businesses and adults. We do not knowingly collect personal information from children. Our website may link to third-party websites; their privacy practices are governed by their own policies.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy when our services, technology or legal obligations change. The updated version will be posted on this page with a revised date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy describes what personal information WebXArtist collects through webxartist.com, why we use it, when we share it and the choices you have."
      sections={sections}
    />
  );
}
