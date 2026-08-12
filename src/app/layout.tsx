import type { Metadata } from "next";
import { Playfair_Display, Noto_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Agence Amour",
    default: "Agence Amour - Cameroon's representative of Agenzia Amore",
  },
  description:
    "Agence Amour is the best international dating agency connecting Cameroon and Europe. Official pre-registration portal for secure matchmaking between African and European singles.",
  keywords: [
    "International dating agency Cameroon",
    "Dating agency Cameroon",
    "International matchmaking",
    "Cameroon dating agency",
    "Europe Africa dating",
    "Agence Amour",
    "Agenzia Amore",
    "international marriage agency",
    "Cameroon matchmaking",
    "pre-registration portal",
    "verified dating",
    "secure matchmaking",
    "Africa Europe love",
    "best dating agency Cameroon",
    "international dating",
    "Cameroon singles",
    "European singles",
    "cross-continental dating",
    "serious relationships",
    "marriage agency Cameroon",
  ],
  authors: [{ name: "Agence Amour" }],
  creator: "Agence Amour",
  publisher: "Agence Amour",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://agenceamour.com",
    languages: {
      en: "https://agenceamour.com/en",
      fr: "https://agenceamour.com/fr",
      it: "https://agenceamour.com/it",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://agenceamour.com",
    title: "Agence Amour - Best International Dating Agency Cameroon & Europe",
    description:
      "Agence Amour is the best international dating agency connecting Cameroon and Europe. Official pre-registration portal for secure matchmaking between African and European singles.",
    siteName: "Agence Amour",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Agence Amour - Best International Dating Agency Cameroon & Europe",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agence Amour - Best International Dating Agency Cameroon & Europe",
    description:
      "Agence Amour is the best international dating agency connecting Cameroon and Europe.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "your-google-verification-code",
  },
  category: "Dating Agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfairDisplay.variable} ${notoSans.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col text-foreground font-sans">
        <ThemeProvider>
          <div className="max-w-7xl w-full flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 py-8">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
