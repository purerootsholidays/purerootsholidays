import type { ReactNode } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function WhatsAppLink({
  message,
  children,
  className = "btn btn-primary",
  label,
}: {
  message: string;
  children: ReactNode;
  className?: string;
  /** Accessible name, when the visible text repeats across a page. */
  label?: string;
}) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      <WhatsAppIcon />
      {children}
    </a>
  );
}
