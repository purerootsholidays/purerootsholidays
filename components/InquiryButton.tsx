"use client";

import type { ReactNode } from "react";
import { openInquiry } from "@/lib/inquiry-dialog";

/** Opens the inquiry popup. Without JavaScript it still works, as a link to an inquiry form on a page. */
export function InquiryButton({
  packageTitle,
  href = "/contact-us#inquiry",
  className = "btn btn-primary",
  label,
  onOpen,
  children = "Send Inquiry",
}: {
  packageTitle?: string;
  href?: string;
  className?: string;
  /** Accessible name, when the visible text repeats across a page. */
  label?: string;
  onOpen?: () => void;
  children?: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-haspopup="dialog"
      aria-label={label}
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        if (openInquiry({ packageTitle })) event.preventDefault();
        onOpen?.();
      }}
    >
      {children}
    </a>
  );
}
