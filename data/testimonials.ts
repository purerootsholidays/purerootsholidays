import type { Testimonial } from "@/lib/types";

/**
 * Add only genuine reviews, with the customer's permission. While the list is empty,
 * the homepage shows a "Travelled with us?" panel with a link to Google Maps instead.
 *
 * Example:
 * { name: "", location: "", trip: "Kashmir Family Tour", quote: "", rating: 5, isPlaceholder: false },
 */
const allTestimonials: Testimonial[] = [];

export const testimonials = allTestimonials.filter((t) => !t.isPlaceholder);
