import LegalPage from "../Components/LegalPage";

export const metadata = {
  title: "Cookie Policy | WebXArtist",
  description: "How webxartist.com uses cookies, Google Analytics, Google Ads and Google Consent Mode, and how to change your cookie choice.",
  alternates: { canonical: "https://www.webxartist.com/cookie-policy" },
};

const sections = [
  { heading: "What cookies are", paragraphs: ["Cookies are small text files stored on your device when you visit a website. Similar technologies, such as local storage, pixels and tags, can store or access information on your device. They help a website function, remember choices, measure use and understand whether advertising leads to an enquiry."] },
  { heading: "Your choice comes first", paragraphs: ["When you first visit webxartist.com, analytics and advertising storage are set to denied by default using Google Consent Mode before Google Analytics and Google Ads measurement are enabled. The cookie banner lets you accept or reject non-essential cookies. If you reject them, Google Analytics and Google Ads will not store analytics or advertising cookies on your device for personalised advertising. Your choice is stored in your browser so we do not ask on every page."] },
  { heading: "Cookies and storage we use", list: ["Strictly necessary storage: remembers your cookie choice and supports security, load balancing and core website functions. These cannot be switched off through our banner because the site needs them to work.", "Analytics cookies (only with consent): Google Analytics, loaded through Google Tag Manager or the Google tag, helps us understand pages visited, traffic sources, device types and interactions so we can improve the website. Google may set cookies such as _ga and _ga_*.", "Advertising cookies (only with consent): Google Ads conversion measurement and ad personalisation may set cookies such as _gcl_au and related identifiers to measure whether an advertisement led to a call, form submission or other conversion and, where permitted, to show relevant advertisements.", "Functionality storage: remembers preferences needed for features you request."] },
  { heading: "Third parties", paragraphs: ["Google provides Google Tag Manager, Google Analytics and Google Ads. Information collected through those services is processed by Google under its own privacy and advertising terms. We do not use cookies to collect your name, email address or phone number directly; information you submit in a form is handled under our Privacy Policy."] },
  { heading: "Changing or withdrawing consent", paragraphs: ["You can change your choice at any time by selecting Cookie Settings in the website footer and then accepting or rejecting non-essential cookies. Withdrawing consent does not affect processing that took place before withdrawal. You can also block or delete cookies in your browser settings, although blocking necessary storage may affect website functions and may cause the banner to appear again."] },
  { heading: "How long cookies last", paragraphs: ["Session cookies expire when you close your browser. Persistent analytics and advertising cookies may last from a few minutes to up to two years, depending on the cookie and Google's settings. Our consent-choice record remains in your browser until you change it, clear site data or we update the consent version and ask again."] },
  { heading: "Updates", paragraphs: ["We may update this policy when we change the tools we use or when legal requirements change. The current version and its date are published on this page."] },
];

export default function CookiePolicyPage() {
  return <LegalPage title="Cookie Policy" intro="This policy explains the cookies and similar technologies used on webxartist.com, why Google Analytics and Google Ads cookies only run after consent, and how to change your choice." sections={sections} />;
}
