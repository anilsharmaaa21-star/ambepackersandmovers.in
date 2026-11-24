import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/page/LegalPage";
import { site } from "@/data/site";
import { JsonLd, pageSchema } from "@/lib/schema";
import { social } from "@/lib/social";

const description = `Terms and conditions for booking and using the packing, moving, vehicle transport and storage services of ${site.name}.`;

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description,
  alternates: { canonical: "/terms-and-conditions" },
  ...social({ url: "/terms-and-conditions", title: `Terms and Conditions | ${site.name}`, description }),
};

const UPDATED = "22 November 2026";

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Service agreement",
    body: (
      <>
        <p>
          {site.name} (GSTIN {site.gstin}) provides household and office relocation, packing and unpacking, car and bike
          transportation, and storage services. By confirming a booking or using our website, you agree to these Terms and
          Conditions.
        </p>
        <p>
          The written quotation or service agreement issued for your move forms part of these terms. If the two differ, the
          quotation or agreement for your move applies.
        </p>
      </>
    ),
  },
  {
    id: "quotation",
    title: "Survey, quotation & pricing",
    body: (
      <>
        <ul>
          <li>Quotations are based on the information you share and on our survey, including the volume of goods, pickup and delivery locations, distance, floor and lift access, and the services you select.</li>
          <li>Additional items, change of address or date, extra floors or long carrying distances, waiting time, or extra labour not included in the quotation may result in revised charges. We will inform you before any extra work is done.</li>
          <li>Prices are subject to applicable taxes, including GST, which are shown on your invoice.</li>
        </ul>
      </>
    ),
  },
  {
    id: "payment",
    title: "Booking & payment",
    body: (
      <ul>
        <li>A booking is confirmed once you accept the quotation and pay the advance amount stated in it.</li>
        <li>The balance is payable on completion of the service, or as specified in your quotation.</li>
        <li>Payment can be made by cash, bank transfer, UPI or other methods we approve. Always ask for an official receipt or invoice.</li>
        <li>If payment is not completed, we may suspend the service, and additional charges such as storage or waiting charges may apply.</li>
      </ul>
    ),
  },
  {
    id: "customer",
    title: "Your responsibilities",
    body: (
      <ul>
        <li>Give accurate details of pickup and delivery addresses, floors, lift availability, parking space and the items to be moved.</li>
        <li>Declare fragile, high-value or special items in advance so they can be packed and handled correctly.</li>
        <li>Arrange any building or society permissions needed for loading and unloading.</li>
        <li>Be present, or have an authorised person present, at pickup and delivery to check the goods and sign the inventory.</li>
        <li>Personally carry cash, jewellery, important documents and other valuables. We do not accept these for transport.</li>
        <li>For vehicle transport, provide valid vehicle documents and remove personal belongings from the vehicle.</li>
      </ul>
    ),
  },
  {
    id: "prohibited",
    title: "Prohibited items",
    body: (
      <>
        <p>For safety and legal reasons, the following must not be included in your consignment:</p>
        <ul>
          <li>hazardous, flammable or explosive materials, such as gas cylinders, fuel, fireworks, paints and chemicals;</li>
          <li>perishable food items and live plants or animals, unless agreed in writing;</li>
          <li>illegal goods, narcotics, or items that need a licence you cannot produce;</li>
          <li>cash, jewellery, precious metals, and important personal or legal documents.</li>
        </ul>
        <p>If prohibited items are found, we may refuse or stop the service without a refund, and you will be responsible for any resulting loss or penalty.</p>
      </>
    ),
  },
  {
    id: "insurance",
    title: "Transit insurance & claims",
    body: (
      <ul>
        <li>We take every care while packing, handling and transporting your goods, and we strongly recommend opting for transit insurance for extra protection against unforeseen events such as accidents, theft or natural calamities.</li>
        <li>Insurance cover, its value and claim settlement are governed by the insurance provider’s policy terms.</li>
        <li>Please check your goods at delivery and note any visible damage or missing items on the delivery receipt or inventory. Report any damage to us in writing as soon as possible, so that a claim can be raised within the insurer’s time limits.</li>
      </ul>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <>
        <p>
          Our liability for loss or damage is limited to the value you declared for the goods and to the cover available under
          any insurance you have opted for. We are not responsible for:
        </p>
        <ul>
          <li>normal wear and tear, or pre-existing defects or damage;</li>
          <li>damage to items packed by you, or to undeclared fragile or high-value items;</li>
          <li>mechanical or electrical faults in appliances, electronics or vehicles that are not caused by external damage in our care;</li>
          <li>loss or delay caused by events beyond our reasonable control, as described below.</li>
        </ul>
      </>
    ),
  },
  {
    id: "delays",
    title: "Delays & events beyond our control",
    body: (
      <p>
        We make every effort to meet the agreed schedule. However, we are not liable for delays caused by traffic, road or
        weather conditions, strikes, accidents, government restrictions, permit checks, natural disasters or other events
        beyond our reasonable control. We will keep you informed if such a delay occurs.
      </p>
    ),
  },
  {
    id: "storage",
    title: "Storage services",
    body: (
      <ul>
        <li>Goods in storage are kept in secure, monitored conditions, with an inventory shared with you.</li>
        <li>Storage charges are payable as agreed in your quotation, and all dues must be cleared before goods are released.</li>
        <li>If storage charges remain unpaid for an extended period, we will contact you. If dues are still not cleared after notice, we may recover them by disposing of the goods as permitted by law.</li>
      </ul>
    ),
  },
  {
    id: "cancellation",
    title: "Rescheduling & cancellation",
    body: (
      <ul>
        <li>To reschedule or cancel, please inform us at least 24 hours before the scheduled service.</li>
        <li>Cancellations after the crew or vehicle has been dispatched, or after the service has started, may incur charges for the time, labour, materials and transport already used.</li>
      </ul>
    ),
  },
  {
    id: "website",
    title: "Website use & intellectual property",
    body: (
      <p>
        The content, logo, images and design of this website belong to {site.name} and may not be copied or reused without
        our written permission. Information on this website is for general guidance; the quotation issued for your move is
        what applies to your booking. See our <Link href="/privacy-policy">Privacy Policy</Link> for how we handle personal
        data.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law & disputes",
    body: (
      <p>
        These terms are governed by the laws of India. We encourage you to contact us first so we can resolve any concern
        quickly. Any dispute that cannot be resolved amicably will be subject to the exclusive jurisdiction of the courts at
        New Delhi.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The version on this page, with its “Last updated” date, applies to new
        bookings from that date.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        For questions, complaints or support, call <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>, email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>, or visit our head office at {site.headOffice.street},{" "}
        {site.headOffice.locality} {site.headOffice.postalCode}.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={pageSchema("WebPage", "/terms-and-conditions", `Terms and Conditions – ${site.name}`, description, { dateModified: "2026-11-22" })} />
      <LegalPage
        title="Terms and Conditions"
        path="/terms-and-conditions"
        updated={UPDATED}
        intro={
          <p>
            Welcome to {site.name}. Please read these Terms and Conditions carefully before booking a survey or a move with
            us. By booking or using our services, you confirm that you have read, understood and agreed to them.
          </p>
        }
        sections={sections}
      />
    </>
  );
}
