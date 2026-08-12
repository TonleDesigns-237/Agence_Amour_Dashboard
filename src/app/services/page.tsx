import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services - Agence Amour | International Dating Agency Cameroon",
  description:
    "Discover our premium matchmaking services at Agence Amour, the best international dating agency connecting Cameroon and Europe.",
  keywords: [
    "Dating services Cameroon",
    "International matchmaking",
    "Agence Amour services",
    "Dating agency services",
    "Cameroon matchmaking services",
  ],
  alternates: {
    canonical: "https://love-agency.com/services",
  },
};

export default function ServicesPage() {
  return <h1>Our Services</h1>;
}
