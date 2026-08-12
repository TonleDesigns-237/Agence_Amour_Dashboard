import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog - Agence Amour | International Dating Agency Cameroon",
  description:
    "Read the latest articles about international dating, matchmaking tips, and success stories from Agence Amour, the best dating agency connecting Cameroon and Europe.",
  keywords: [
    "Dating blog Cameroon",
    "International dating tips",
    "Agence Amour blog",
    "Matchmaking advice",
    "Cameroon dating blog",
  ],
  alternates: {
    canonical: "https://love-agency.com/blog",
  },
};

export default function BlogPage() {
  return <h1>Our Blog</h1>;
}
