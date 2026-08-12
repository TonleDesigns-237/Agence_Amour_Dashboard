import type { Metadata } from "next";
import { Playfair_Display, Noto_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import DashboardHeader from "@/components/DashboardHeader";
import ClientLayoutGuard from "@/components/ClientLayoutGuard";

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
  metadataBase: new URL("http://localhost:3001"),
  title: {
    template: "%s | Agence Amour",
    default: "Agence Amour - Staff Portal",
  },
  description: "Administrative control panel for Agenzia Amore",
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
      <body className="min-h-screen flex flex-col text-foreground font-sans bg-gray-50 dark:bg-[#0a0a0a]">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ClientLayoutGuard>
            <DashboardHeader />
            {/* 
              ============ GLOBAL PADDING FIX ============ 
              We put the padding here, applied to ALL pages.
              `px-8` = 32px Left & Right.
              `max-w-7xl` ensures it doesn't stretch infinitely on huge monitors.
              `w-full` fills the rest.
              ============================================
            */}
            <main className="w-full flex-1 flex flex-col max-w-7xl mx-auto px-8">
              {children}
            </main>
          </ClientLayoutGuard>
        </ThemeProvider>
      </body>
    </html>
  );
}
