import { Roboto_Mono, Space_Grotesk, VT323 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar.server";
import Footer from "@/components/footer.client";
import { LanguageProvider } from "@/components/language-provider.client";
import { getLocale } from "@/lib/i18n/server";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { portfolioMetadata } from "@/lib/seo";

const mono = Roboto_Mono({ subsets: ["latin"], variable: "--font-mono" });
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});
const pixel = VT323({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pixel",
});

export function generateMetadata() {
  return {
    ...portfolioMetadata(),
    icons: "https://img.icons8.com/ios-filled/50/FFFFFF/source-code.png",
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = getLocale();
  return (
    <html
      lang={locale}
      className={`${mono.variable} ${display.variable} ${pixel.variable}`}
    >
      <body className="min-h-screen pb-[var(--mobile-nav-clearance)] font-mono md:pb-0">
        <LanguageProvider locale={locale}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-amber focus:p-4 focus:text-plum-950"
          >
            {dictionaries[locale].navigation.skip}
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
