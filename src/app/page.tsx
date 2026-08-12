import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Agence Amour - Best International Dating Agency Cameroon & Europe",
  description:
    "Agence Amour is the best international dating agency connecting Cameroon and Europe. Official pre-registration portal for secure matchmaking.",
  keywords: [
    "International dating agency Cameroon",
    "Dating agency Cameroon",
    "Agence Amour",
    "Cameroon matchmaking",
    "Europe Africa dating",
  ],
  openGraph: {
    title: "Agence Amour - Best International Dating Agency Cameroon & Europe",
    description:
      "Agence Amour is the best international dating agency connecting Cameroon and Europe.",
    url: "https://love-agency.com",
  },
  alternates: {
    canonical: "https://love-agency.com",
  },
};

const reasons = [
  {
    number: "01",
    title: "Verified Global Singles",
    description:
      "We support authentic connections between African and European singles of all genders, verifying respect, life projects, and moral intent.",
  },
  {
    number: "02",
    title: "Visa & Language Coaching",
    description:
      "We provide language learning advice, video-meet assistance, and essential preparation for consular visas and marital paperwork.",
  },
  {
    number: "03",
    title: "Privacy and Confidentiality",
    description:
      "Private telephone numbers, messaging coordinates, and addresses are secured unless both parties mutually decide to reveal them.",
  },
  {
    number: "04",
    title: "Success-Oriented Marriage",
    description:
      "No virtual simulations, chatbot schemes, or pay-per-minute screens. We are dedicated to realistic and highly professional marital outcomes.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="hero-section">
        <div className="max-w-4xl mx-auto">
          {/* Official Badge */}
          <div className="hero-badge">
            <span>✦</span> OFFICIAL INFORMATION - CAMEROON <span>✦</span>
          </div>

          <h1 className="hero-title">
            We are the bridge of love between Africa and Europe
          </h1>

          <p className="hero-subtitle">
            Your premium, verified matchmaking platform. Agence Amour is the
            exclusive partner of 'Agenzia Amore' in Cameroon. This site is the
            official pre-registration portal for secure matchmaking and
            contacts.
          </p>

          <div className="hero-buttons">
            <Button asChild size="lg" className="btn-preregister">
              <Link href="/signup">Register at Agency</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/contact">Free Request Consulting</Link>
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-12 text-white/80 text-sm">
            <span className="flex items-center gap-2">
              <span className="text-brand-gold">✓</span> 100% Verified Members
            </span>
            <span className="flex items-center gap-2">
              <span className="text-brand-gold">✓</span> Real Face-to-Face Dates
            </span>
            <span className="flex items-center gap-2">
              <span className="text-brand-gold">✓</span> Personal Matchmakers
            </span>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="why-choose-us">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-mono font-bold">
              TRUST &amp; SECURITY
            </span>
            <h2 className="section-title section-title-light">
              Why Choose Agence Amour?
            </h2>
            <p className="section-subtitle">
              We are the exclusive official representative in Cameroon and the
              official pre-registration portal of the international network of
              Agenzia Amore. Though we are a newly established local agency, our
              team operates with outstanding professionalism and experience to
              guide your pre-enrollment safely to reach them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((reason) => (
              <div key={reason.number} className="feature-card">
                <span className="feature-number">
                  {reason.number} // MATCHMAKER APPROVED
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
