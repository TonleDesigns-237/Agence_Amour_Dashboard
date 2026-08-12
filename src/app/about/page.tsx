import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Agence Amour | International Dating Agency Cameroon",
  description:
    "Learn about Agence Amour, the best international dating agency connecting Cameroon and Europe. We are the exclusive representative of Agenzia Amore in Cameroon.",
  keywords: [
    "About Agence Amour",
    "About International dating agency Cameroon",
    "About Dating agency Cameroon",
    "About Agence Amour Cameroon",
    "matchmaking agency",
  ],
  alternates: {
    canonical: "https://love-agency.com/about",
  },
};

export default function AboutPage() {
  return <h1>About Love Agency</h1>;
}
