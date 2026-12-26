import { siteConfig } from "./config";
import { rememberInquirySent } from "./inquiry-dialog";

export type Inquiry = {
  fullName: string;
  mobile: string;
  email: string;
  travelDate: string;
  travellers: string;
  destination: string;
  package: string;
  message: string;
};

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

const todayIso = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
};

export function validateInquiry(values: Inquiry, earliestDate = todayIso()): InquiryErrors {
  const errors: InquiryErrors = {};
  if (values.fullName.trim().length < 2) errors.fullName = "Enter your full name.";

  const digits = values.mobile.replace(/\D/g, "");
  if (!/^[+\d][\d\s()-]*$/.test(values.mobile.trim()) || digits.length < 10 || digits.length > 15) {
    errors.mobile = "Enter a mobile number with at least 10 digits, with country code if outside India.";
  }
  const email = values.email.trim();
  if (email && (email.length > 150 || !/^[^\s@<>,;:"()]+@[^\s@<>,;:"()]+\.[^\s@<>,;:"()]+$/.test(email))) {
    errors.email = "Enter a full email address, like name@example.com.";
  }
  if (values.travelDate && values.travelDate < earliestDate) {
    errors.travelDate = "Choose today or a later date.";
  }
  const travellers = Number(values.travellers);
  if (!Number.isInteger(travellers) || travellers < 1 || travellers > 100) {
    errors.travellers = "Enter a number from 1 to 100.";
  }
  if (values.message.length > 1500) errors.message = "Keep the message under 1,500 characters.";
  return errors;
}

export function inquiryRows(values: Inquiry) {
  const rows: [string, string][] = [
    ["Name", values.fullName.trim()],
    ["Mobile", values.mobile.trim()],
    ["Email", values.email.trim()],
    ["Travel date", values.travelDate],
    ["Travellers", values.travellers],
    ["Destination", values.destination],
    ["Package", values.package],
    ["Message", values.message.trim()],
  ];
  return rows.filter(([, value]) => value);
}

/** Plain-text version, offered on WhatsApp and email if sending fails. */
export const inquiryText = (values: Inquiry) =>
  [`Hello ${siteConfig.name}, I would like to plan a trip.`, "", ...inquiryRows(values).map(([k, v]) => `${k}: ${v}`)].join("\n");

/** Sends the inquiry as JSON to /api/inquiry, or to the endpoint set in the environment. Any 2xx response counts as success. */
export async function sendInquiry(endpoint: string, values: Inquiry) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...values, page: window.location.pathname }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`Inquiry endpoint responded with ${response.status}`);
  rememberInquirySent();
}
