"use client";

import { usePathname } from "next/navigation";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

/** Floating button. `messages` maps a page path to a message about that package or destination. */
export function WhatsAppButton({ messages }: { messages: Record<string, string> }) {
  const pathname = usePathname();
  return (
    <a
      href={whatsappLink(messages[pathname] ?? whatsappMessages.general())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#1f8f4e] text-white shadow-[0_8px_24px_-6px_rgb(15_53_36/0.55)] ring-4 ring-mist/70 transition-colors hover:bg-forest sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon width={28} height={28} />
    </a>
  );
}
