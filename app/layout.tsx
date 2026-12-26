import type { Metadata, Viewport } from "next";
import { Anek_Latin, Young_Serif } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { InquiryDialog } from "@/components/InquiryDialog";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { destinations } from "@/data/destinations";
import { images } from "@/data/images";
import { packages } from "@/data/packages";
import { getLogo } from "@/lib/assets";
import { siteConfig } from "@/lib/config";
import { organizationSchema } from "@/lib/schema";
import { whatsappMessages } from "@/lib/whatsapp";
import "./globals.css";

const heading = Young_Serif({ weight: "400", subsets: ["latin"], variable: "--font-heading", display: "swap" });
const body = Anek_Latin({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  robots: siteConfig.isLive ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
  ...(siteConfig.integrations.googleVerification
    ? { verification: { google: siteConfig.integrations.googleVerification } }
    : {}),
};

export const viewport: Viewport = { themeColor: "#0b2d0e" };

const inquiryMessages = Object.fromEntries([
  ...packages.map((p) => [`/kashmir-packages/${p.slug}`, whatsappMessages.package(p.title)]),
  ...destinations.map((d) => [`/destinations/${d.slug}`, whatsappMessages.destination(d.name)]),
]) as Record<string, string>;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { gaId } = siteConfig.integrations;
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[10px] focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-forest"
        >
          Skip to content
        </a>
        <JsonLd data={organizationSchema(getLogo()?.src)} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton messages={inquiryMessages} />
        <InquiryDialog
          photos={Object.fromEntries(packages.map((p) => [p.title, p.image.src]))}
          defaultPhoto={images.classicTour.src}
        />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
