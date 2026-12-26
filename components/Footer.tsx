import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { mainNav, siteConfig } from "@/lib/config";
import { FacebookIcon, InstagramIcon } from "./icons";
import { Logo } from "./Logo";

function LinkColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-3 text-lg text-white">{title}</h2>
      <ul className="grid gap-0.5">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="inline-block py-1 leading-snug text-white/85 underline-offset-4 hover:text-white hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const { links, phone, email, address } = siteConfig;
  const contactLink = "flex items-start gap-2.5 py-1 leading-snug text-white/85 underline-offset-4 hover:text-white hover:underline";
  return (
    <footer className="bg-forest-deep text-white">
      <div className="shell grid gap-x-10 gap-y-10 pt-14 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.4fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo onDark />
          <p className="mt-5 max-w-sm text-white/85">
            A Kashmir-based travel company in Chandoosa, Baramulla. We plan customised holidays across the valley, from Dal
            Lake to Gurez.
          </p>
          <address className="mt-5 grid gap-0.5 not-italic">
            <a href={`tel:${phone.e164}`} className={contactLink}>
              <Phone size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-gold" /> {phone.display}
            </a>
            <a href={`mailto:${email}`} className={contactLink}>
              <Mail size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-gold" /> {email}
            </a>
            <a href={links.googleMaps} target="_blank" rel="noopener noreferrer" className={contactLink}>
              <MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-gold" />
              <span>
                {address.full}
                <span className="block text-sm">Open in Google Maps</span>
              </span>
            </a>
          </address>
          <p className="mt-4 text-white/85">
            {siteConfig.registration.label}: <span className="font-semibold text-gold-light">{siteConfig.registration.number}</span>
          </p>
          <div className="mt-5 flex gap-2.5">
            <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-[10px] bg-white/10 hover:bg-white/20">
              <InstagramIcon />
            </a>
            <a href={links.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-11 place-items-center rounded-[10px] bg-white/10 hover:bg-white/20">
              <FacebookIcon />
            </a>
          </div>
        </div>
        <LinkColumn title="Quick links" links={[...mainNav, { href: "/blog", label: "Travel Blog" }]} />
        <LinkColumn
          title="Destinations"
          links={destinations.map((d) => ({ href: `/destinations/${d.slug}`, label: d.name }))}
        />
        <LinkColumn
          title="Tour packages"
          links={packages.map((p) => ({ href: `/kashmir-packages/${p.slug}`, label: p.title }))}
        />
      </div>
      <div className="border-t border-white/15">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5 pr-24 text-[1.0625rem] text-white/85 max-lg:flex-col max-lg:items-start">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <p>
            Created by{" "}
            <a
              href="https://deenxconsultancy.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 font-semibold text-gold-light underline-offset-4 hover:underline"
            >
              Deenx Consultancy
            </a>
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {[
              ["/privacy-policy", "Privacy Policy"],
              ["/terms-and-conditions", "Terms & Conditions"],
              ["/image-credits", "Image credits"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="inline-block py-1 underline-offset-4 hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
