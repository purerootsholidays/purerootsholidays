"use client";

import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/config";
import { whatsappMessages } from "@/lib/whatsapp";
import { InquiryButton } from "./InquiryButton";
import { NavLinks } from "./NavLinks";
import { WhatsAppLink } from "./WhatsAppLink";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-11 cursor-pointer place-items-center rounded-[10px] border border-forest/25 text-forest"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto border-t border-line bg-mist px-5 pt-4 pb-8 sm:px-8"
      >
        <NavLinks variant="mobile" onNavigate={() => setOpen(false)} />
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-5">
          <InquiryButton onOpen={() => setOpen(false)} className="btn btn-primary col-span-2" />
          <WhatsAppLink message={whatsappMessages.general()} className="btn btn-outline px-2">WhatsApp</WhatsAppLink>
          <a href={`tel:${siteConfig.phone.e164}`} aria-label={`Call ${siteConfig.phone.display}`} className="btn btn-outline px-2">
            <Phone size={18} aria-hidden="true" /> Call us
          </a>
        </div>
      </nav>
    </div>
  );
}
