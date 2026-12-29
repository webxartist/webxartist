import LegalPage from "../Components/LegalPage";

export const metadata = {
  title: "Refund & Cancellation Policy | WebXArtist",
  description: "Cancellation and refund terms for WebXArtist website design, development, e-commerce, SEO and digital marketing services.",
  alternates: { canonical: "https://www.webxartist.com/refund-policy" },
};

const sections = [
  { heading: "Scope", paragraphs: ["This policy applies to website design, development, e-commerce, SEO, advertising management, maintenance and other digital services bought from WebXArtist. A quotation, proposal or invoice may contain project-specific cancellation terms, which prevail where they differ."] },
  { heading: "Cancelling before work begins", paragraphs: ["If you cancel in writing before we have started work and before we have incurred third-party costs for your project, we will refund the amount paid, less any payment-gateway or bank charges that are not returned to us. Domain registration, hosting, premium themes, plugins, stock assets, advertising spend and other third-party purchases made for you are non-refundable once ordered."] },
  { heading: "Cancelling after work has begun", paragraphs: ["Digital services are produced to your requirements. If you cancel after work begins, you will be charged for work completed, time reserved and costs incurred up to the cancellation date, including design concepts, development, content, research, campaign setup and project management. Any balance paid beyond that amount will be refunded. Advance payments are applied against this work and are not automatically refundable in full once work has started."] },
  { heading: "Milestones and delivered work", paragraphs: ["Amounts for a milestone that has been delivered, approved or put to use are non-refundable. If you believe a deliverable does not match the agreed scope, tell us in writing within seven days of delivery and give us a reasonable opportunity to correct it. A refund for an undelivered milestone will be considered where we are unable to deliver it or to correct a material failure to meet the agreed scope."] },
  { heading: "Monthly and recurring services", paragraphs: ["SEO, advertising management, maintenance and similar recurring services may be cancelled in writing before the next billing period begins. Fees for a period that has already started are non-refundable because resources and work are allocated for that period, unless we have failed to provide the agreed service. Advertising spend paid to Google, Meta or another platform is governed by that platform and is not refundable by WebXArtist."] },
  { heading: "Delays caused by missing content or approvals", paragraphs: ["If a project is paused for more than 30 days because content, access, payment or approvals are outstanding, we may treat the current milestone as completed to the extent of work performed and reschedule the remaining work. A refund is not payable solely because of a delay caused by missing inputs."] },
  { heading: "How to request cancellation or a refund", paragraphs: ["Email webxartist@gmail.com from the email address used for the project, or call +91 95943 78606, stating your name, invoice or project reference, the service purchased and the reason for the request. We will acknowledge the request, review the work completed and tell you the outcome and any amount payable."] },
  { heading: "Refund method and timing", paragraphs: ["Approved refunds are made to the original payment method where possible, or otherwise by bank transfer to an account in the payer's name. We aim to process an approved refund within 7 to 14 business days. Your bank or payment provider may take additional time to credit the amount. Taxes and third-party charges will be adjusted where required by law or where they cannot be recovered."] },
  { heading: "Chargebacks and disputes", paragraphs: ["Please contact us first so we can resolve a concern. If a chargeback is raised for work that was authorised and delivered, we may provide the quotation, invoice, communications and deliverables to the payment provider and suspend services until the dispute is resolved."] },
  { heading: "Your statutory rights", paragraphs: ["Nothing in this policy removes a right or remedy that cannot be excluded under applicable Indian consumer or other law."] },
];

export default function RefundPolicyPage() {
  return <LegalPage title="Refund & Cancellation Policy" intro="This policy explains when a WebXArtist project or recurring service may be cancelled, how charges for completed work are calculated and how approved refunds are paid." sections={sections} />;
}
