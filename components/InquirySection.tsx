import { InquiryForm } from "./InquiryForm";

export function InquirySection({
  title,
  intro,
  defaultDestination,
  defaultPackage,
}: {
  title: string;
  intro?: string;
  defaultDestination?: string;
  defaultPackage?: string;
}) {
  return (
    <section id="inquiry" className="rounded-[20px] bg-white p-5 shadow-card ring-1 ring-forest/8 sm:p-8">
      <h2 className="text-2xl sm:text-3xl">{title}</h2>
      {intro && <p className="mt-2 mb-6 text-ink-soft">{intro}</p>}
      <InquiryForm
        defaultDestination={defaultDestination}
        defaultPackage={defaultPackage}
      />
    </section>
  );
}
