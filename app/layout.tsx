import type { Metadata } from "next";
import { Libre_Baskerville, Source_Sans_3 } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCta } from "@/components/layout/MobileCta";
import { SessionProvider } from "@/components/providers/SessionProvider";
import "./globals.css";

const serif = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Charles Curtis Center | World Ancient Traditions & Cultural Heritage",
    template: "%s | Charles Curtis Center",
  },
  description:
    "Research internships and programs for Native American youth in cultural heritage and language preservation. Affiliated with ICCS USA.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Charles Curtis Center",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="pb-20 md:pb-0">
        <SessionProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <MobileCta />
        </SessionProvider>
      </body>
    </html>
  );
}
