"use client";

import { CalendarDays, CircleAlert, CircleCheck, LoaderCircle, MessageSquareText, Minus, Phone, Plus, Send, User, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { siteConfig } from "@/lib/config";
import { inquiryText, sendInquiry, validateInquiry, type Inquiry, type InquiryErrors } from "@/lib/inquiry";
import { whatsappLink } from "@/lib/whatsapp";

type Status = "idle" | "sending" | "sent" | "failed";

function Field({
  id,
  label,
  icon: Icon,
  error,
  optional,
  className = "",
  compact,
  children,
}: {
  id: string;
  label: string;
  icon: typeof User;
  error?: string;
  optional?: boolean;
  className?: string;
  /** On phones: smaller label and no icon, so two fields fit side by side. */
  compact?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className={`block font-semibold ${compact ? "mb-1 text-sm whitespace-nowrap sm:mb-1.5 sm:text-[0.95rem]" : "mb-1.5 text-[0.95rem]"}`}>
        {label}
        {optional && <span className={`font-normal text-ink-soft ${compact ? "max-xs:hidden" : ""}`}> (optional)</span>}
      </label>
      <div className="relative">
        <Icon size={19} aria-hidden="true" className={`pointer-events-none absolute top-3.5 left-3.5 z-10 text-gold-ink${compact ? " max-sm:hidden" : ""}`} />
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm leading-snug font-medium text-[#a4341f]">
          {error}
        </p>
      )}
    </div>
  );
}

export function InquiryForm({
  defaultDestination = "",
  defaultPackage = "",
  compact = false,
}: {
  defaultDestination?: string;
  defaultPackage?: string;
  /** Shorter message box, for the popup. */
  compact?: boolean;
}) {
  const uid = useId();
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [prepared, setPrepared] = useState("");
  const [travellers, setTravellers] = useState("2");
  const sentRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  const edited = (name: keyof Inquiry) => {
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    if (status !== "sending") setStatus("idle");
  };
  const fieldClass = `field field-icon ${compact ? "max-sm:min-h-11 max-sm:px-3 max-sm:py-2 max-xs:px-1.5" : ""}`;
  const attrs = (name: keyof Inquiry) => ({
    id: `${uid}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-error` : undefined,
    onChange: () => edited(name),
    className: fieldClass,
  });
  const wide = compact ? "col-span-2" : "sm:col-span-2";
  const step = (by: 1 | -1) => {
    setTravellers((value) => String(Math.min(100, Math.max(1, (Number.parseInt(value, 10) || 0) + by))));
    edited("travellers");
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // Honeypot: people never see or fill this field.

    const read = (name: keyof Inquiry) => String(data.get(name) ?? "");
    const values: Inquiry = {
      fullName: read("fullName"),
      mobile: read("mobile"),
      email: "",
      travelDate: read("travelDate"),
      travellers: read("travellers"),
      destination: read("destination"),
      package: read("package"),
      message: read("message"),
    };

    const found = validateInquiry(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      setStatus("idle");
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    setPrepared(inquiryText(values));
    setStatus("sending");
    try {
      await sendInquiry(siteConfig.integrations.inquiryEndpoint, values);
      setTravellers("2");
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-forest-deep text-gold-light ring-4 ring-gold/40">
          <CircleCheck size={34} aria-hidden="true" />
        </span>
        <h3 ref={sentRef} tabIndex={-1} className="mt-5 text-2xl outline-none">
          Inquiry sent
        </h3>
        <p className="mt-2 max-w-sm text-ink-soft">
          Thank you. We will contact you on the mobile number you gave us.
          {defaultPackage && ` Your inquiry is about the ${defaultPackage}.`}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline mt-6">
          Send another inquiry
        </button>
      </div>
    );
  }

  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Kashmir trip inquiry")}&body=${encodeURIComponent(prepared)}`;
  const stepButton =
    "grid size-9 cursor-pointer place-items-center rounded-lg bg-beige/70 text-forest transition-colors hover:bg-gold disabled:cursor-default disabled:opacity-40";

  return (
    <form onSubmit={onSubmit} noValidate className={`grid sm:grid-cols-2 sm:gap-4 ${compact ? "grid-cols-2 gap-3" : "gap-4"}`}>
      <Field compact={compact} id={`${uid}-fullName`} label="Full name" icon={User} error={errors.fullName}>
        <input {...attrs("fullName")} type="text" autoComplete="name" required maxLength={100} placeholder="Your name" />
      </Field>
      <Field compact={compact} id={`${uid}-mobile`} label="Mobile number" icon={Phone} error={errors.mobile}>
        <input {...attrs("mobile")} type="tel" autoComplete="tel" inputMode="tel" required maxLength={24} placeholder={compact ? "Your number" : "With WhatsApp, if you use it"} />
      </Field>
      <Field compact={compact} id={`${uid}-travelDate`} label="Travel date" icon={CalendarDays} optional error={errors.travelDate}>
        <input {...attrs("travelDate")} type="date" />
      </Field>
      <Field compact={compact} id={`${uid}-travellers`} label={compact ? "Travellers" : "Number of travellers"} icon={Users} error={errors.travellers}>
        <input
          {...attrs("travellers")}
          type="number"
          inputMode="numeric"
          min={1}
          max={100}
          required
          value={travellers}
          onChange={(event) => {
            setTravellers(event.target.value);
            edited("travellers");
          }}
          className={`${fieldClass} [appearance:textfield] pr-24 [&::-webkit-inner-spin-button]:appearance-none`}
        />
        <span className={`absolute flex gap-1 ${compact ? "top-1 right-1 sm:top-1.5 sm:right-1.5" : "top-1.5 right-1.5"}`}>
          <button type="button" onClick={() => step(-1)} disabled={Number(travellers) <= 1} aria-label="One traveller fewer" className={stepButton}>
            <Minus size={17} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="One traveller more" className={stepButton}>
            <Plus size={17} aria-hidden="true" />
          </button>
        </span>
      </Field>
      {/* Not shown: they tell us which page or package the inquiry came from. */}
      <input type="hidden" name="destination" value={defaultDestination} />
      <input type="hidden" name="package" value={defaultPackage} />
      <Field compact={compact} id={`${uid}-message`} label="Message" icon={MessageSquareText} optional error={errors.message} className={wide}>
        <textarea
          {...attrs("message")}
          rows={compact ? 2 : 4}
          maxLength={1500}
          placeholder="Children's ages, hotel preference, places you want to see"
        />
      </Field>
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div role="status" aria-live="polite" className={`empty:hidden ${wide}`}>
        {status === "failed" && (
          <div className="flex gap-2.5 rounded-[10px] bg-[#a4341f]/10 p-4 leading-snug">
            <CircleAlert size={20} className="shrink-0 text-[#a4341f]" aria-hidden="true" />
            <p>
              The inquiry was not sent. Your details are still in the form, so you can try again,{" "}
              <a className="text-link" href={whatsappLink(prepared)} target="_blank" rel="noopener noreferrer">
                send them on WhatsApp
              </a>{" "}
              or{" "}
              <a className="text-link" href={mailto}>
                email us
              </a>
              .
            </p>
          </div>
        )}
      </div>

      <div className={wide}>
        <button type="submit" className="btn btn-primary min-h-12 w-full text-[1.0625rem]" disabled={status === "sending"}>
          {status === "sending" ? (
            <>
              <LoaderCircle size={19} className="animate-spin" aria-hidden="true" /> Sending inquiry
            </>
          ) : (
            <>
              <Send size={18} aria-hidden="true" /> Send Inquiry
            </>
          )}
        </button>
        <p className="mt-2.5 text-center text-sm text-ink-soft">
          We use these details to reply to you. Read our{" "}
          <Link href="/privacy-policy" target="_blank" className="text-link font-medium">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
