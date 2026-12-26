export const OPEN_INQUIRY = "open-inquiry";

const SENT_KEY = "inquiry-sent";

/** Remembered until the tab is closed, so the popup does not open by itself again after an inquiry. */
export function rememberInquirySent() {
  try {
    sessionStorage.setItem(SENT_KEY, "1");
  } catch {
    // Storage can be blocked. The popup then simply opens again on the next visit.
  }
}

export function wasInquirySent() {
  try {
    return sessionStorage.getItem(SENT_KEY) !== null;
  } catch {
    return false;
  }
}

export type InquiryRequest = {
  /** Shown in the popup and included in the inquiry. */
  packageTitle?: string;
};

/** Returns true when the popup handled the request. */
export const openInquiry = (request: InquiryRequest) =>
  !window.dispatchEvent(new CustomEvent(OPEN_INQUIRY, { detail: request, cancelable: true }));
