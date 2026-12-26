import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { siteConfig } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Pure Roots Holidays",
  description: "How Pure Roots Holidays uses the details you share by inquiry form, WhatsApp, phone or email, and how to ask for changes or deletion.",
  path: "/privacy-policy",
});

const { name, email, phone, address, integrations } = siteConfig;

// The wording follows the configured integrations. Have it reviewed before launch.
const sections: LegalSection[] = [
  {
    title: "Who we are",
    body: <p>{name} is a travel company based in {address.full}. In this policy, &ldquo;we&rdquo; means {name}.</p>,
  },
  {
    title: "What you share with us",
    body: (
      <>
        <p>When you send an inquiry we ask for your name, mobile number, travel date, number of travellers and any message you add. The short form on the homepage asks for your name, mobile number, group size and, if you wish, email address. If you start from a package or destination page, its name is included.</p>
        <p>If you go ahead with a booking, we may also need names, ages, copies of identity documents and health or food needs, because hotels and checkpoints ask for them.</p>
      </>
    ),
  },
  {
    title: "How the inquiry form works",
    body: <p>When you submit the form, the website sends your details to our business email inbox, which is hosted by Google, so that we can reply to you. The website itself does not keep a copy.</p>,
  },
  {
    title: "How we use your details",
    body: (
      <ul>
        <li>To reply to your inquiry and prepare a quote</li>
        <li>To arrange hotels, vehicles and other services you have agreed to</li>
        <li>To contact you before and during your trip</li>
        <li>To meet legal, tax or security requirements</li>
      </ul>
    ),
  },
  {
    title: "Who else may see them",
    body: <p>We share only what is needed with the hotels, drivers and local services involved in your trip, and with authorities when the law requires it. We do not sell your details.</p>,
  },
  {
    title: "Other services on this website",
    body: (
      <>
        <p>WhatsApp, Google Maps, Instagram and Facebook have their own privacy policies, which apply when you use them. The contact page loads a map from Google.</p>
        {integrations.gaId ? (
          <p>We use Google Analytics to understand which pages are visited. It sets cookies and collects usage data such as device type and approximate location. You can block it in your browser settings.</p>
        ) : (
          <p>We do not run analytics or advertising cookies on this website at present.</p>
        )}
      </>
    ),
  },
  {
    title: "Keeping and removing your details",
    body: (
      <p>
        We keep inquiry and booking details for as long as we need them for your trip and our records. To see, correct or delete what we hold, write to{" "}
        <a className="text-link" href={`mailto:${email}`}>{email}</a> or call {phone.display}.
      </p>
    ),
  },
  { title: "Changes to this policy", body: <p>We will update this page if the way we handle personal details changes.</p> },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="What we ask for, why we ask for it and what happens to it."
      path="/privacy-policy"
      sections={sections}
    />
  );
}
