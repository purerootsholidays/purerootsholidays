import { SectionHeading } from "./SectionHeading";

const steps = [
  { title: "Choose Your Destination", text: "Pick a package, or tell us the places and dates you have in mind." },
  { title: "Customize Your Holiday", text: "We send an itinerary and quote. Change it until it feels right." },
  { title: "Enjoy Your Kashmir Journey", text: "Your driver meets you on arrival, and we stay in touch throughout." },
];

export function HowItWorks() {
  return (
    <section className="bg-beige/60 py-10 lg:py-14">
      <div className="shell">
        <SectionHeading title="How it works" />
        <ol className="grid gap-6 lg:grid-cols-3 lg:gap-10">
          {steps.map(({ title, text }, i) => (
            <li key={title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-forest font-display text-lg leading-none text-white"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg">{title}</h3>
                <p className="mt-1 leading-snug text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
