import { Plus } from "lucide-react";
import { faqSchema } from "@/lib/schema";
import type { Faq } from "@/lib/types";
import { JsonLd } from "./JsonLd";

/** Numbered question cards. Opening one closes the others. Includes the FAQ structured data. */
export function FaqList({ faqs, firstOpen = false }: { faqs: Faq[]; firstOpen?: boolean }) {
  return (
    <div className="grid content-start gap-2.5">
      <JsonLd data={faqSchema(faqs)} />
      {faqs.map((faq, i) => (
        <details
          key={faq.question}
          name="faq"
          open={firstOpen && i === 0}
          className="accordion group overflow-hidden rounded-[14px] border border-forest/10 bg-white transition-shadow open:border-gold/70 open:shadow-[inset_4px_0_0_var(--color-gold)]"
        >
          <summary className="items-center! px-4 py-3 leading-snug font-semibold text-forest sm:px-5">
            <span className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-beige/70 text-sm font-bold transition-colors group-open:bg-forest group-open:text-white"
              >
                {i + 1}
              </span>
              {faq.question}
            </span>
            <Plus size={20} aria-hidden="true" className="accordion-icon mt-0!" />
          </summary>
          <p className="pr-5 pb-4 pl-[3.9rem] text-base leading-relaxed text-ink-soft sm:pr-12 sm:pl-[4.15rem]">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function FAQ({
  faqs,
  title = "Questions travellers ask",
  intro,
}: {
  faqs: Faq[];
  title?: string;
  intro?: string;
}) {
  return (
    <section className="py-10 lg:py-14">
      <div className="shell grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <h2 className="text-[clamp(1.6rem,2.7vw,2.15rem)]">{title}</h2>
          {intro && <p className="mt-2 max-w-md text-ink-soft">{intro}</p>}
        </div>
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}
