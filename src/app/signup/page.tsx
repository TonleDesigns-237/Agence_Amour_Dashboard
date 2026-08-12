import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pre-Register - Agence Amour | International Dating Agency Cameroon",
  description:
    "Pre-register with Agence Amour, the best international dating agency connecting Cameroon and Europe. Start your journey to find love today.",
  keywords: [
    "Pre-register dating agency",
    "Sign up Cameroon dating",
    "International dating registration",
    "Agence Amour registration",
  ],
  alternates: {
    canonical: "https://love-agency.com/signup",
  },
  robots: {
    index: false, // Don't index signup page
    follow: true,
  },
};

export default function SignUpPage() {
  return <h1>Sign Up</h1>;
}
