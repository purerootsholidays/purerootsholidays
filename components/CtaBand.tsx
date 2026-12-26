import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";
import { whatsappMessages } from "@/lib/whatsapp";
import { WhatsAppLink } from "./WhatsAppLink";

export function CtaBand({
  title = "Let's Plan Your Kashmir Escape",
  text = "Your dream Kashmir holiday is just one conversation away.",
  message = whatsappMessages.general(),
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="shell pt-4 pb-10 lg:pb-14">
      <div className="relative isolate overflow-hidden rounded-[20px] bg-forest-deep px-6 py-9 sm:px-12 lg:py-11">
        <Image src={images.cta.src} alt="" fill sizes="(min-width: 1248px) 1184px, 100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-deep/90 to-forest-deep/35" />
        <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] text-white">{title}</h2>
        <p className="mt-2 max-w-md text-white/95">{text}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <WhatsAppLink message={message} className="btn btn-light">
            Chat on WhatsApp
          </WhatsAppLink>
          <Link href="/kashmir-packages" className="btn btn-ghost-light">
            Explore Tour Packages
          </Link>
        </div>
      </div>
    </section>
  );
}
