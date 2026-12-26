"use client";

import { useEffect, useRef, useState } from "react";

/** Sticky in-page menu that marks the section being read. */
export function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        const first = document.getElementById(sections[0].id);
        if (entry) setActive(entry.target.id);
        else if (first && first.getBoundingClientRect().top > window.innerHeight * 0.25) setActive(first.id);
      },
      { rootMargin: "-25% 0px -70% 0px" },
    );
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [sections]);

  // On phones, keep the active item in view without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>("[aria-current]");
    if (list && item) list.scrollTo({ left: item.offsetLeft - 20 });
  }, [active]);

  return (
    <nav aria-label="On this page" className="sticky top-[4.5rem] z-30 border-y border-line bg-mist lg:top-20">
      <ul ref={listRef} className="shell relative flex gap-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {sections.map(({ id, label }) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className="block border-b-[3px] border-transparent pt-3.5 pb-3 leading-tight font-medium text-ink-soft transition-colors hover:text-forest aria-[current]:border-forest aria-[current]:text-forest"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
