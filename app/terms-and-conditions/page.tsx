import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { siteConfig } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions | Pure Roots Holidays",
  description: "Terms for using the Pure Roots Holidays website and requesting a trip: quotes, bookings, changes, cancellations, documents and responsibility.",
  path: "/terms-and-conditions",
});

const { name, email, phone } = siteConfig;

/** General terms only. Add your actual payment and cancellation rules, and have them reviewed before launch. */
const sections: LegalSection[] = [
  { title: "Using this website", body: <p>This website describes trips offered by {name}. By using it, you agree to these terms. The information is for planning, and is not a confirmed offer.</p> },
  {
    title: "Prices and quotes",
    body: (
      <>
        <p>Prices on this website are starting prices for guidance. Your price depends on travel dates, hotels, vehicle, group size and availability.</p>
        <p>Only a written quote from us, for your own dates, states the price of your trip and what it includes.</p>
      </>
    ),
  },
  { title: "Booking", body: <p>Sending an inquiry does not create a booking. A trip is booked when you have accepted the written quote, made any agreed payment and received our written confirmation.</p> },
  { title: "Payment, changes and cancellation", body: <p>The payment schedule, change rules and cancellation charges for your trip are given in writing with your quote, because they depend on the hotels and services chosen. Please read them before you pay.</p> },
  {
    title: "Weather, roads and closures",
    body: <p>Snow, landslides, strikes, security measures and official closures can affect travel in Kashmir. When this happens, we may need to change the route, hotel or order of the trip. We will explain the options and any extra cost before you decide.</p>,
  },
  {
    title: "Your responsibilities",
    body: (
      <ul>
        <li>Carry valid original photo ID, and any permits needed for your route</li>
        <li>Give us correct names, ages and contact details</li>
        <li>Tell us about health conditions that could affect travel or altitude</li>
        <li>Follow local laws, safety instructions and restrictions on photography</li>
        <li>Consider travel insurance that covers medical care, delays and cancellation</li>
      </ul>
    ),
  },
  { title: "Services run by others", body: <p>Hotels, airlines, the gondola, taxi unions, pony handlers and activity operators run their own services under their own rules. We will help if something goes wrong, but we do not control those services.</p> },
  { title: "Content and photographs", body: <p>The text on this website belongs to {name}. Some photographs are used under open licences and are credited on the image credits page.</p> },
  {
    title: "Contact",
    body: (
      <p>
        Questions about these terms? Write to <a className="text-link" href={`mailto:${email}`}>{email}</a> or call {phone.display}.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="How inquiries, quotes and bookings work with us."
      path="/terms-and-conditions"
      sections={sections}
    />
  );
}
