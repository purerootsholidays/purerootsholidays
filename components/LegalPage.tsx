import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

export type LegalSection = { title: string; body: ReactNode };

export function LegalPage({ title, intro, path, sections }: { title: string; intro: string; path: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHeader title={title} intro={intro} trail={[{ label: title, href: path }]} />
      <div className="shell max-w-3xl py-10 lg:py-14">
        {sections.map(({ title: heading, body }) => (
          <section key={heading} className="mb-9">
            <h2 className="mb-3 text-2xl">{heading}</h2>
            <div className="grid gap-3 [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-1.5 [&_ul]:pl-6">{body}</div>
          </section>
        ))}
      </div>
    </>
  );
}
