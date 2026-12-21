"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function ClientLayoutGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/login") {
      setIsAuthenticated(true);
      setChecking(false);
      return;
    }

    const token =
      sessionStorage.getItem("accessToken") ||
      localStorage.getItem("accessToken");

    if (!token) {
      router.replace("/login");
    } else {
      setIsAuthenticated(true);
    }

    setChecking(false);
  }, [router, pathname]);

  if (checking) return null;
  if (!isAuthenticated) return null;

  return (
    <div className={pathname === "/login" ? "w-full" : "w-full md:w-[80%] md:ml-[20%]"}>
      {children}
    </div>
  );
}
