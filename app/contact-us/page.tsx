import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { FAQ } from "@/components/FAQ";
import { InquirySection } from "@/components/InquirySection";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { FacebookIcon, InstagramIcon } from "@/components/icons";
import { contactFaqs } from "@/data/faqs";
import { images } from "@/data/images";
import { siteConfig } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";
import { whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Contact Pure Roots Holidays | Plan Your Kashmir Trip",
  description:
    "Call, WhatsApp or email Pure Roots Holidays in Chandoosa, Baramulla. Send your dates and group size for a customised Kashmir itinerary and quote.",
  path: "/contact-us",
  image: images.blogGuide,
});

export default function ContactPage() {
  const { phone, email, address, links, owner } = siteConfig;
  return (
    <>
      <PageHeader
        title="Plan your Kashmir journey"
        intro="WhatsApp is the quickest way to reach us. You can also call, email or fill in the form with a few details."
        trail={[{ label: "Contact Us", href: "/contact-us" }]}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <WhatsAppLink message={whatsappMessages.general()}>Chat on WhatsApp</WhatsAppLink>
          <a href={`tel:${phone.e164}`} className="btn btn-outline">
            <Phone size={18} aria-hidden="true" /> Call {phone.display}
          </a>
          <a href={`mailto:${email}`} className="btn btn-outline">
            <Mail size={18} aria-hidden="true" /> Send an email
          </a>
        </div>
      </PageHeader>
      <div className="shell grid grid-cols-1 gap-10 py-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14 lg:py-14">
        <InquirySection title="Send an inquiry" intro="Name, mobile number and group size are enough to start." />
        <section>
          <h2 className="text-2xl sm:text-3xl">Our office</h2>
          <address className="mt-4 grid gap-4 not-italic">
            <p className="flex gap-3">
              <MapPin size={20} aria-hidden="true" className="mt-1 shrink-0 text-gold-ink" />
              <span>
                <span className="block font-semibold">{siteConfig.name}</span>
                {address.full}
                <span className="block text-ink-soft">Owner: {owner}</span>
              </span>
            </p>
            <p className="flex gap-3">
              <Phone size={20} aria-hidden="true" className="mt-1 shrink-0 text-gold-ink" />
              <a href={`tel:${phone.e164}`} className="text-link">
                {phone.display}
              </a>
            </p>
            <p className="flex gap-3">
              <Mail size={20} aria-hidden="true" className="mt-1 shrink-0 text-gold-ink" />
              <a href={`mailto:${email}`} className="text-link break-all">
                {email}
              </a>
            </p>
          </address>
          <iframe
            src={links.mapEmbed}
            title="Map of the Chandoosa area in Baramulla"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-6 h-72 w-full rounded-[20px] border-0 bg-beige"
          />
          <a href={links.googleMaps} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-4 w-full">
            <MapPin size={18} aria-hidden="true" /> Open our location in Google Maps
          </a>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-2">
              <InstagramIcon /> Instagram
            </a>
            <a href={links.facebook} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-2">
              <FacebookIcon /> Facebook
            </a>
          </div>
        </section>
      </div>
      <FAQ faqs={contactFaqs} title="Before you write" />
    </>
  );
}
