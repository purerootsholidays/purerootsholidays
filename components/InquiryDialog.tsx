"use client";

import { Phone, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/config";
import { OPEN_INQUIRY, wasInquirySent, type InquiryRequest } from "@/lib/inquiry-dialog";
import { InquiryForm } from "./InquiryForm";

/** Pages where the popup never opens by itself: they have the form already, or are there to be read. */
const NO_AUTO_OPEN = ["/contact-us", "/privacy-policy", "/terms-and-conditions"];
const AUTO_OPEN_MS = 800;

const steps = ["You send your plans", "We reply with an itinerary and quote", "You change it until it feels right"];

/**
 * The inquiry popup. It is mounted once in the layout and opened by any <InquiryButton>.
 * `photos` maps a package title to its photo; `defaultPhoto` is used for general inquiries.
 */
export function InquiryDialog({ photos, defaultPhoto }: { photos: Record<string, string>; defaultPhoto: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [request, setRequest] = useState<InquiryRequest | null>(null);

  useEffect(() => {
    const onOpen = (event: Event) => {
      event.preventDefault(); // Tells the button that the popup is taking over from its link.
      setRequest({ ...(event as CustomEvent<InquiryRequest>).detail });
    };
    window.addEventListener(OPEN_INQUIRY, onOpen);
    return () => window.removeEventListener(OPEN_INQUIRY, onOpen);
  }, []);

  // On phones the popup opens once each time the website is loaded, not on every page change.
  useEffect(() => {
    if (!window.matchMedia("(max-width: 39.99rem)").matches) return;
    if (NO_AUTO_OPEN.includes(window.location.pathname) || wasInquirySent()) return;
    const timer = setTimeout(() => setRequest((current) => current ?? {}), AUTO_OPEN_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!request || !dialog || dialog.open) return;
    dialog.showModal();
    titleRef.current?.focus();
  }, [request]);

  const close = () => dialogRef.current?.close();
  const title = request?.packageTitle;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="inquiry-dialog-title"
      onMouseDown={(event) => event.target === event.currentTarget && close()}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto overscroll-contain rounded-[22px] bg-white text-ink shadow-2xl backdrop:bg-forest-deep/75 lg:max-w-[60rem]"
    >
      {/* Rendered on first use, so pages do not carry a second copy of the form. */}
      {request && (
        <div className="lg:grid lg:grid-cols-[21rem_1fr]">
          <div className="relative isolate flex flex-col justify-end overflow-hidden border-b-[3px] border-gold bg-forest-deep px-4 py-3.5 text-white sm:py-5 sm:px-6 lg:border-r-[3px] lg:border-b-0 lg:p-7">
            <Image
              src={photos[title ?? ""] ?? defaultPhoto}
              alt=""
              fill
              sizes="(min-width: 1024px) 700px, 600px"
              className="-z-20 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-forest-deep/75 lg:bg-transparent lg:bg-linear-to-t lg:from-forest-deep lg:via-forest-deep/85 lg:via-50% lg:to-forest-deep/10" />
            <h2 id="inquiry-dialog-title" ref={titleRef} tabIndex={-1} className="flex min-h-11 items-center pr-12 text-[clamp(1.1rem,5.3vw,1.6rem)] text-white lg:block lg:min-h-0 outline-none lg:pr-0 lg:text-3xl">
              {title ?? "Plan your Kashmir trip"}
            </h2>
            <p className="leading-snug text-white/95 max-sm:hidden lg:mt-2">Tell us your plans. Your trip is built around you.</p>
            <ol className="mt-5 hidden gap-3 lg:grid">
              {steps.map((step, i) => (
                <li key={step} className="flex items-center gap-3 leading-snug">
                  <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-gold text-sm font-bold text-forest-deep">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <a href={`tel:${siteConfig.phone.e164}`} className="mt-6 hidden items-center gap-2.5 border-t border-white/25 pt-4 font-semibold hover:underline lg:flex">
              <Phone size={18} aria-hidden="true" className="text-gold-light" /> {siteConfig.phone.display}
            </a>
          </div>
          <div className="p-4 sm:p-6 lg:p-8 lg:pt-7">
            <p className="mb-5 hidden pr-12 font-display text-2xl text-forest lg:block">Send an inquiry</p>
            {/* Details typed so far are kept if the popup is closed and reopened for the same package. */}
            <InquiryForm key={title ?? "general"} compact defaultPackage={title} />
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close inquiry form"
            className="absolute top-3.5 right-3 z-20 sm:right-3.5 grid size-11 cursor-pointer place-items-center rounded-full border border-white/50 bg-forest-deep/60 text-white transition-colors hover:bg-gold hover:text-forest-deep lg:border-forest/15 lg:bg-beige/70 lg:text-forest"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </dialog>
  );
}
