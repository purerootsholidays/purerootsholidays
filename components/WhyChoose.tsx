import { Car, CalendarRange, Headset, HeartHandshake, MapPinned, Route } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const reasons = [
  { icon: MapPinned, title: "Local Kashmir Travel Knowledge", text: "Based in Baramulla, we plan around real roads and seasons." },
  { icon: Route, title: "Customized Holiday Packages", text: "Change the days, places and hotels to suit you." },
  { icon: HeartHandshake, title: "Personalized Travel Assistance", text: "You speak to people who know your booking." },
  { icon: Car, title: "Comfortable Transportation", text: "Private vehicles matched to your group and luggage." },
  { icon: CalendarRange, title: "Flexible Travel Planning", text: "Room to adjust the day when the weather changes." },
  { icon: Headset, title: "Customer-Focused Support", text: "Reach us by phone or WhatsApp with any question." },
];

export function WhyChoose() {
  return (
    <section className="bg-beige/60 py-10 lg:py-14">
      <div className="shell">
        <SectionHeading title="Why Choose Pure Roots Holidays" />
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-8">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <Icon size={28} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-forest" />
              <div>
                <h3 className="text-lg">{title}</h3>
                <p className="mt-1 leading-snug text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
