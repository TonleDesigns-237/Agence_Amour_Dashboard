"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

export function Loader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide loader after 2 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-rose-50 via-white to-pink-100 dark:from-[rgb(26,10,10)] dark:via-[rgb(45,10,10)] dark:to-[rgb(212,27,43)]">
      <div className="relative">
        <div className="absolute inset-0 bg-rose-500/20 rounded-full blur-2xl animate-pulse" />
        <Heart className="h-16 w-16 text-brand-red animate-pulse relative z-10" />
      </div>
      <div className="mt-6 text-center">
        <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">
          Agence Amour
        </h1>
        <p className="text-sm text-gray-500 dark:text-white/60 mt-1 animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
}
