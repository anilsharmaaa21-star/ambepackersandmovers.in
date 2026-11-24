import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/page/LegalPage";
import { site } from "@/data/site";
import { JsonLd, pageSchema } from "@/lib/schema";
import { social } from "@/lib/social";

const description = `How ${site.name} collects, uses, shares and protects your personal data when you use our website or moving services.`;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy-policy" },
  ...social({ url: "/privacy-policy", title: `Privacy Policy | ${site.name}`, description }),
};

const UPDATED = "22 November 2026";
const contactLine = (
  <>
    email <a href={`mailto:${site.email}`}>{site.email}</a>, call <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>, or write to
    us at {site.headOffice.street}, {site.headOffice.locality} {site.headOffice.postalCode}
  </>
);

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        This website, <strong>{site.url.replace("https://", "")}</strong>, is operated by <strong>{site.name}</strong>{" "}
        (GSTIN {site.gstin}), with its head office at {site.headOffice.street}, {site.headOffice.locality}{" "}
        {site.headOffice.postalCode}, India. In this policy, “we”, “us” and “our” refer to {site.name}, and “you” refers
        to anyone who visits our website or uses our services.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>We collect only the information we need to quote for, plan and carry out your move:</p>
        <ul>
          <li><strong>Contact details:</strong> your name, phone number and, if you share it, email address.</li>
          <li><strong>Move details:</strong> pickup and delivery addresses or areas, moving date, the service you need, floor and lift details, and a description of your items.</li>
          <li><strong>Photos and videos</strong> of your items or rooms, if you choose to send them to help us quote.</li>
          <li><strong>Billing details:</strong> the name, address and, for businesses, GSTIN needed for invoices, and records of payments made to us.</li>
          <li><strong>Vehicle details</strong> such as registration number and condition notes, when we transport a car or bike.</li>
          <li><strong>Technical data:</strong> when you visit the website, our hosting provider automatically records basic information such as IP address, browser type, device and pages visited, for security and to keep the site working properly.</li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-collect",
    title: "How we collect it",
    body: (
      <>
        <p>We receive information when you:</p>
        <ul>
          <li>call us, message us on WhatsApp or email us;</li>
          <li>fill in the quote or callback form on this website. Submitting the form opens WhatsApp with your details pre-filled, and the details reach us only when you send that message;</li>
          <li>book a survey, or speak with our team during a survey or move;</li>
          <li>contact us through our Google Business Profile listings or social media pages.</li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>respond to your enquiry and prepare a quotation;</li>
          <li>schedule surveys and plan, carry out and track your move;</li>
          <li>keep you updated by call, SMS, WhatsApp or email about your booking;</li>
          <li>issue invoices and receipts, and arrange transit insurance or handle claims if you opt for them;</li>
          <li>improve our services and handle feedback or complaints;</li>
          <li>meet our legal, tax and regulatory obligations.</li>
        </ul>
        <p>We send offers or promotional messages only if you have agreed to receive them, and you can opt out at any time.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "When we share information",
    body: (
      <>
        <p>We do <strong>not</strong> sell, rent or trade your personal data. We share it only as needed to deliver your move:</p>
        <ul>
          <li>with our branch staff, crew and drivers who carry out your move;</li>
          <li>with transport, carrier or storage partners involved in your relocation;</li>
          <li>with insurance providers, if you choose transit insurance or make a claim;</li>
          <li>with service providers that help us run our business, such as website hosting, telephone and messaging services, and payment providers;</li>
          <li>with government authorities or law enforcement when required by law.</li>
        </ul>
      </>
    ),
  },
  {
    id: "third-party",
    title: "Third-party services",
    body: (
      <p>
        Messages you send us on WhatsApp are handled by WhatsApp (Meta) under its own privacy policy. Our contact page shows a
        map from Google Maps, and our “Directions” and review links open Google Maps; Google may collect data under its own
        privacy policy when you use them. Links to our social media pages are governed by those platforms’ policies. We are
        not responsible for the privacy practices of these third-party services.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        Our website does not currently use advertising or analytics cookies. Embedded third-party content such as Google Maps
        may set its own cookies. If we add analytics or advertising tools in future, we will update this policy before doing
        so. You can block or delete cookies in your browser settings at any time.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep data",
    body: (
      <p>
        We keep your information only as long as needed to provide our services, resolve disputes or claims, and meet legal
        requirements. Invoices and accounting records are retained for the period required under Indian tax laws. Enquiries
        that do not lead to a booking are deleted when they are no longer needed.
      </p>
    ),
  },
  {
    id: "security",
    title: "How we protect your data",
    body: (
      <p>
        Our website is served only over a secure (HTTPS) connection. Access to customer information is limited to staff who
        need it for your move. While we take reasonable steps to protect your data, no method of transmission or storage is
        completely secure.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the Digital Personal Data Protection Act, 2023 and other applicable Indian law, you may:</p>
        <ul>
          <li>ask for a summary of the personal data we hold about you;</li>
          <li>ask us to correct, complete or update it;</li>
          <li>ask us to erase it, where we are not required to keep it by law;</li>
          <li>withdraw any consent you have given, such as for promotional messages;</li>
          <li>raise a grievance with us, and if it is not resolved, approach the Data Protection Board of India.</li>
        </ul>
        <p>To make a request, {contactLine}. We will respond within a reasonable time.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>Our services are meant for adults. We do not knowingly collect personal data from anyone under 18.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. The latest version will always be on this page with its “Last updated”
        date. Please check it periodically.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact & grievances",
    body: <p>For any question, request or complaint about your personal data, {contactLine}.</p>,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={pageSchema("WebPage", "/privacy-policy", `Privacy Policy – ${site.name}`, description, { dateModified: "2026-11-22" })} />
      <LegalPage
        title="Privacy Policy"
        path="/privacy-policy"
        updated={UPDATED}
        intro={
          <p>
            At {site.name} we respect your privacy. This policy explains what personal information we collect when you use
            our website or moving services, how we use and protect it, and the choices you have.
          </p>
        }
        sections={sections}
      />
    </>
  );
}
