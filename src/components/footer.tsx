import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

// ===== Simple Icons SVGs =====
const FacebookIcon = () => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 fill-current"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 fill-current"
  >
    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.015 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.985 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.057-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319.935 20.651.522 19.86.217c-.765-.296-1.636-.499-2.913-.558C15.667.015 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.052 1.805.249 2.227.414.562.217.962.478 1.382.897.419.42.68.82.897 1.382.165.422.362 1.057.414 2.227.055 1.265.071 1.647.071 4.85s-.016 3.585-.071 4.85c-.052 1.17-.249 1.805-.414 2.227-.217.562-.478.962-.897 1.382-.42.419-.82.68-1.382.897-.422.165-1.057.362-2.227.414-1.265.055-1.647.071-4.85.071s-3.585-.016-4.85-.071c-1.17-.052-1.805-.249-2.227-.414-.562-.217-.962-.478-1.382-.897-.419-.42-.68-.82-.897-1.382-.165-.422-.362-1.057-.414-2.227-.055-1.265-.071-1.647-.071-4.85s.016-3.585.071-4.85c.052-1.17.249-1.805.414-2.227.217-.562.478-.962.897-1.382.42-.419.82-.68 1.382-.897.422-.165 1.057-.362 2.227-.414 1.265-.055 1.647-.071 4.85-.071zM12 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16.2a4.2 4.2 0 1 1 0-8.4 4.2 4.2 0 0 1 0 8.4zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const TelegramIcon = () => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 fill-current"
  >
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

const TiktokIcon = () => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 fill-current"
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.06.02-12.09z" />
  </svg>
);

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://facebook.com", label: "Facebook", icon: FacebookIcon },
  { href: "https://instagram.com", label: "Instagram", icon: InstagramIcon },
  { href: "https://t.me", label: "Telegram", icon: TelegramIcon },
  { href: "https://tiktok.com", label: "TikTok", icon: TiktokIcon },
];

export function Footer() {
  return (
    <footer className="bg-background border-t border-gray-200 dark:border-white/15 mt-auto lg:px-30 xs:px-10">
      <div className="max-w-7xl mx-auto py-4">
        {/* ===== Main Footer Grid ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-20 gap-4">
          {/* Column 1 - Brand */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="h-5 w-5 text-brand-red" />
              <h3 className="text-xl font-heading font-bold">
                <span className="text-brand-red">Agence</span>
                <span className="text-foreground"> Amour</span>
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Exclusive official representative in Cameroon of Agenzia Amore.
              The official pre-registration portal for secure Africa-Europe
              matchmaking.
            </p>
            <div className="mt-3 space-y-1 text-sm text-muted-foreground">
              {/* Location */}
              <div className="flex items-center gap-2">
                <span className="text-base">📍</span>
                <span>Yaoundé, Cameroon</span>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-2">
                <span className="text-base">📞</span>
                <span>+237 6XX XXX XXX</span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2">
                <span className="text-3xl">✉</span>
                <span>contact@love-agency.com</span>
              </div>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="font-heading font-semibold text-base mb-3 text-foreground">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-brand-red transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Follow Us */}
          <div className="lg:col-span-5">
            <h4 className="font-heading font-semibold text-base mb-3 text-foreground">
              Follow Us
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors text-muted-foreground hover:text-brand-red"
                    aria-label={link.label}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Follow us on social media for updates and success stories.
            </p>
          </div>

          {/* Column 4 - Get Started */}
          <div className="lg:col-span-5">
            <h4 className="font-heading font-semibold text-base mb-3 text-foreground">
              Get Started
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Ready to find your perfect match? Join Agence Amour today.
            </p>
            <Button asChild className="btn-preregister">
              <Link href="/signup" className="btn-preregister">
                Pre-Register Now
              </Link>
            </Button>
          </div>
        </div>

        {/* ===== Bottom Bar ===== */}
        <div className="mt-4 pt-4 border-t dark:border-t-white/20 border-border text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Agence Amour. All rights reserved.
            <span className="hidden sm:inline mx-2">|</span>
            <span className="block sm:inline text-xs text-muted-foreground/70">
              Exclusive official pre-registration representative in Cameroon for
              Agenzia Amore
            </span>
          </p>
          <p className="text-xs text-muted-foreground/50 mt-1 font-mono tracking-wider">
            NOI CREIAMO L&apos;INNAMORAMENTO // MILANO &amp; YAOUNDÉ
          </p>
        </div>
      </div>
    </footer>
  );
}
