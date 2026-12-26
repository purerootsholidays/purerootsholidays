"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Mail, Minus, Phone, Plus, Send, User, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { siteConfig } from "@/lib/config";
import { inquiryText, sendInquiry, validateInquiry, type Inquiry, type InquiryErrors } from "@/lib/inquiry";
import { whatsappLink } from "@/lib/whatsapp";

type Status = "idle" | "sending" | "sent" | "failed";

const noSubscription = () => () => {};
const control =
  "h-full w-full min-w-0 bg-transparent text-[1.0625rem] font-semibold text-forest outline-none placeholder:font-normal placeholder:text-ink-soft/75";

function Cell({
  name,
  label,
  icon: Icon,
  error,
  optional,
  children,
}: {
  name: string;
  label: string;
  icon: typeof Mail;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`finder-${name}`} className="mb-1 block h-5 text-sm leading-5 font-semibold">
        {label}
        {optional && <span className="font-normal text-ink-soft"> (optional)</span>}
      </label>
      <div
        className={`flex h-11 items-center gap-2.5 rounded-[10px] border bg-mist px-3 transition-colors focus-within:border-forest focus-within:bg-white focus-within:ring-2 focus-within:ring-gold/60 hover:border-forest ${error ? "border-[#a4341f]" : "border-forest/25"}`}
      >
        <Icon size={19} aria-hidden="true" className="shrink-0 text-gold-ink lg:max-xl:hidden" />
        {children}
      </div>
      {error && (
        <p id={`finder-${name}-error`} className="mt-1 text-sm leading-snug font-medium text-[#a4341f]">
          {error}
        </p>
      )}
    </div>
  );
}

/** Short inquiry under the homepage hero. It is emailed like the full form, then links to the packages. */
export function TripFinder() {
  const [travellers, setTravellers] = useState("2");
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [prepared, setPrepared] = useState("");
  const sentRef = useRef<HTMLHeadingElement>(null);
  // Off until the page is interactive, so contact details can never end up in the address bar.
  const ready = useSyncExternalStore(noSubscription, () => true, () => false);

  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  const edited = (name: keyof Inquiry) => {
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    if (status !== "sending") setStatus("idle");
  };
  const invalid = (name: keyof Inquiry) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `finder-${name}-error` : undefined,
  });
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

    const values: Inquiry = {
      fullName: String(data.get("fullName") ?? ""),
      mobile: String(data.get("mobile") ?? ""),
      email: String(data.get("email") ?? ""),
      travelDate: "",
      travellers,
      destination: "",
      package: "",
      message: "",
    };
    const found = validateInquiry(values);
    setErrors(found);
    const firstInvalid = ["fullName", "travellers", "mobile", "email"].find((name) => name in found);
    if (firstInvalid) {
      setStatus("idle");
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    setPrepared(inquiryText(values));
    setStatus("sending");
    try {
      await sendInquiry(siteConfig.integrations.inquiryEndpoint, values);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const panel = "rounded-[22px] bg-white p-4 shadow-[0_24px_60px_-28px_rgb(15_53_36/0.45)] ring-1 ring-forest/10 sm:p-5";

  if (status === "sent") {
    return (
      <div className={`${panel} flex flex-wrap items-center gap-x-5 gap-y-4`}>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-forest-deep text-gold-light ring-4 ring-gold/40">
          <CircleCheck size={26} aria-hidden="true" />
        </span>
        <div className="min-w-48 flex-1">
          <h2 ref={sentRef} tabIndex={-1} className="text-xl outline-none">
            Inquiry sent
          </h2>
          <p className="text-ink-soft">Thank you. We will contact you with a plan for your trip.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/kashmir-packages" className="btn btn-primary">
            See all packages
          </Link>
          <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline">
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  const stepButton =
    "grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg bg-beige/70 text-forest transition-colors hover:bg-gold disabled:cursor-default disabled:opacity-40";

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Plan my trip" className={`${panel} grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.95fr_1.15fr_1.15fr_auto]`}>
      <Cell name="fullName" label="Full name" icon={User} error={errors.fullName}>
        <input
          id="finder-fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          placeholder="Your name"
          onChange={() => edited("fullName")}
          {...invalid("fullName")}
          className={control}
        />
      </Cell>
      <Cell name="travellers" label="Number of travellers" icon={Users} error={errors.travellers}>
        <div className="relative h-full min-w-0 flex-1">
          <input
            id="finder-travellers"
            name="travellers"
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
            {...invalid("travellers")}
            className={`${control} [appearance:textfield] pr-16 [&::-webkit-inner-spin-button]:appearance-none`}
          />
          <span className="absolute inset-y-0 -right-1.5 flex items-center gap-1">
            <button type="button" onClick={() => step(-1)} disabled={Number(travellers) <= 1} aria-label="One traveller fewer" className={stepButton}>
              <Minus size={17} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="One traveller more" className={stepButton}>
              <Plus size={17} aria-hidden="true" />
            </button>
          </span>
        </div>
      </Cell>
      <Cell name="mobile" label="Phone number" icon={Phone} error={errors.mobile}>
        <input
          id="finder-mobile"
          name="mobile"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          maxLength={24}
          placeholder="Your mobile number"
          onChange={() => edited("mobile")}
          {...invalid("mobile")}
          className={control}
        />
      </Cell>
      <Cell name="email" label="Email" optional icon={Mail} error={errors.email}>
        <input
          id="finder-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={150}
          placeholder="you@example.com"
          onChange={() => edited("email")}
          {...invalid("email")}
          className={control}
        />
      </Cell>
      <button type="submit" disabled={!ready || status === "sending"} className="btn btn-primary w-full text-[1.0625rem] sm:col-span-2 lg:col-span-1 lg:mt-6 lg:px-5">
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
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div role="status" aria-live="polite" className="empty:hidden sm:col-span-full">
        {status === "failed" && (
          <div className="flex gap-2.5 rounded-[10px] bg-[#a4341f]/10 px-4 py-3 leading-snug">
            <CircleAlert size={20} className="shrink-0 text-[#a4341f]" aria-hidden="true" />
            <p>
              The inquiry was not sent. Your details are still here, so you can try again or{" "}
              <a className="text-link" href={whatsappLink(prepared)} target="_blank" rel="noopener noreferrer">
                send them on WhatsApp
              </a>
              .
            </p>
          </div>
        )}
      </div>
      <p className="flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm text-ink-soft sm:col-span-full">
        <span>
          We use these details to reply to you. Read our{" "}
          <Link href="/privacy-policy" target="_blank" className="text-link font-medium">
            Privacy Policy
          </Link>
          .
        </span>
        <Link href="/kashmir-packages" className="text-link">
          See all packages
        </Link>
      </p>
    </form>
  );
}
