"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Heart,
  LogOut,
  LayoutDashboard,
  FileText,
  Users,
  HardDrive,
  Mail,
  UserCircle,
  Calendar, // <--- Added Import
  Ticket,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

interface User {
  username: string;
  clearanceLevel: number;
}

export default function DashboardHeader() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  // Hooks must run unconditionally at the top!
  useEffect(() => {
    const token =
      sessionStorage.getItem("accessToken") ||
      localStorage.getItem("accessToken");
    if (!token) {
      if (pathname !== "/login") {
        router.replace("/login");
      }
      return;
    }

    const apiBaseUrl =
      process.env.NEXT_PUBLIC_API_URL || "https://api.love-agency.com";
    fetch(`${apiBaseUrl}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (res.status === 401) {
          sessionStorage.removeItem("accessToken");
          localStorage.removeItem("accessToken");
          router.replace("/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.username) {
          setUser(data);
        }
      })
      .catch((err) => console.error("Header fetch error:", err));
  }, [router, pathname]);

  const handleLogout = async () => {
    const token =
      sessionStorage.getItem("accessToken") ||
      localStorage.getItem("accessToken");
    sessionStorage.removeItem("accessToken");
    localStorage.removeItem("accessToken");

    const apiBaseUrl =
      process.env.NEXT_PUBLIC_API_URL || "https://api.love-agency.com";
    try {
      await fetch(`${apiBaseUrl}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (err) {
      console.error("Logout error:", err);
    }
    window.location.href = "/login";
  };

  const isRootDashboard = pathname === "/";

  // ==============================================
  // CRITICAL FIX: Early return MUST be at the bottom!
  // This satisfies React's Rules of Hooks.
  // ==============================================
  if (pathname === "/login") return null;
  // ==============================================

  return (
    <header className="sticky top-0 z-50 w-full md:fixed md:left-0 md:top-0 md:w-[20%] md:h-screen bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md border-b md:border-b-0 md:border-r border-gray-200/50 dark:border-white/10 px-4 sm:px-6 py-3 md:py-6 flex md:flex-col items-center md:items-stretch justify-between gap-6">
      <div className="flex md:flex-col items-center md:items-stretch gap-6">
        <Link href="/" className="flex flex-col items-start gap-0 group">
          <h1 className="font-heading font-bold text-xl leading-tight flex items-center gap-1.5">
            <Heart className="h-5 w-5 text-brand-red" />
            <span className="text-brand-red">Agence</span>
            <span className="text-foreground">Amour</span>
          </h1>
          <p className="text-[10px] mt-1 text-muted-foreground dark:text-brand-gold font-sans tracking-wider uppercase">
            Yaoundé • Representative of Agenzia Amore
          </p>
        </Link>

        <nav className="hidden md:flex md:flex-col items-stretch gap-1">
          <Link
            href="/"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase rounded-md transition-colors ${pathname === "/" ? "bg-[#d41b2b]/10 text-[#d41b2b]" : "text-gray-500 dark:text-gray-400 hover:text-[#d41b2b]"}`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            Home
          </Link>
          <Link
            href="/articles"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase rounded-md transition-colors ${pathname.startsWith("/articles") ? "bg-[#d41b2b]/10 text-[#d41b2b]" : "text-gray-500 dark:text-gray-400 hover:text-[#d41b2b]"}`}
          >
            <FileText className="h-3.5 w-3.5" />
            Articles
          </Link>
          <Link
            href="/staff"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase rounded-md transition-colors ${pathname.startsWith("/staff") ? "bg-[#d41b2b]/10 text-[#d41b2b]" : "text-gray-500 dark:text-gray-400 hover:text-[#d41b2b]"}`}
          >
            <Users className="h-3.5 w-3.5" />
            Staff
          </Link>
          <Link
            href="/backups"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase rounded-md transition-colors ${pathname.startsWith("/backups") ? "bg-[#d41b2b]/10 text-[#d41b2b]" : "text-gray-500 dark:text-gray-400 hover:text-[#d41b2b]"}`}
          >
            <HardDrive className="h-3.5 w-3.5" />
            Backups
          </Link>
          <Link
            href="/contacts"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase rounded-md transition-colors ${pathname.startsWith("/contacts") ? "bg-[#d41b2b]/10 text-[#d41b2b]" : "text-gray-500 dark:text-gray-400 hover:text-[#d41b2b]"}`}
          >
            <Mail className="h-3.5 w-3.5" />
            Inbox
          </Link>
          <Link
            href="/registrations"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase rounded-md transition-colors ${pathname.startsWith("/registrations") ? "bg-[#d41b2b]/10 text-[#d41b2b]" : "text-gray-500 dark:text-gray-400 hover:text-[#d41b2b]"}`}
          >
            <UserCircle className="h-3.5 w-3.5" />
            Customers
          </Link>
          <Link
            href="/sales-codes"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase rounded-md transition-colors ${pathname.startsWith("/sales-codes") ? "bg-[#d41b2b]/10 text-[#d41b2b]" : "text-gray-500 dark:text-gray-400 hover:text-[#d41b2b]"}`}
          >
            <Ticket className="h-3.5 w-3.5" />
            Sales Codes
          </Link>
          {/* ===== ADDED APPOINTMENTS LINK ===== */}
          <Link
            href="/appointments"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase rounded-md transition-colors ${pathname.startsWith("/appointments") ? "bg-[#d41b2b]/10 text-[#d41b2b]" : "text-gray-500 dark:text-gray-400 hover:text-[#d41b2b]"}`}
          >
            <Calendar className="h-3.5 w-3.5" />
            Appointments
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden md:inline text-sm text-gray-500 dark:text-gray-400">
          Welcome,{" "}
          <span className="font-medium text-gray-900 dark:text-white">
            {user?.username || "Staff"}
          </span>
        </span>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
