"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, FileText, Users, Clock } from "lucide-react";

interface User {
  id: string;
  username: string;
  email: string;
  clearanceLevel: number;
  permissions: string[];
  isProtected: boolean;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token =
      sessionStorage.getItem("accessToken") ||
      localStorage.getItem("accessToken");
    // if (!token) {
    //   router.replace("/login");
    //   return;
    // }

    const apiBaseUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
    fetch(`${apiBaseUrl}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
    })
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          sessionStorage.removeItem("accessToken");
          localStorage.removeItem("accessToken");
          router.replace("/login");
          return;
        }
        if (!res.ok) throw new Error("Failed to fetch user");
        return res.json();
      })
      .then((data) => {
        if (data) {
          setUser(data);
          const userData = JSON.stringify({
            username: data.username,
            clearanceLevel: data.clearanceLevel,
          });
          localStorage.setItem("user", userData);
          sessionStorage.setItem("user", userData);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
        sessionStorage.removeItem("accessToken");
        localStorage.removeItem("accessToken");
        window.location.href = "/login";
      });
  }, [router]);

  if (loading) return null;

  return (
    <div className="py-12 w-full">
      {" "}
      {/* Removed heavy padding, Layout handles it! */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          Welcome to your Dashboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Operational control overview for Agence Amour staff
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Total Users
            </h3>
            <Users className="h-5 w-5 text-[#d41b2b]" />
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            0
          </div>
        </div>
        <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Total Articles
            </h3>
            <FileText className="h-5 w-5 text-[#d41b2b]" />
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            0
          </div>
        </div>
        <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Pending Requests
            </h3>
            <Clock className="h-5 w-5 text-[#d41b2b]" />
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            0
          </div>
        </div>
      </div>
      <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-8 max-w-2xl shadow-sm">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
          <Heart className="h-5 w-5 text-[#d41b2b] fill-[#d41b2b]" />
          Account Information
        </h2>
        <div className="space-y-4 text-sm text-gray-900 dark:text-white">
          <div className="flex justify-between border-b border-gray-200 dark:border-white/5 pb-3">
            <span className="text-gray-500 dark:text-gray-400">Username:</span>
            <span className="font-medium">{user?.username}</span>
          </div>
          <div className="flex justify-between border-b border-gray-200 dark:border-white/5 pb-3">
            <span className="text-gray-500 dark:text-gray-400">Email:</span>
            <span className="font-medium">{user?.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 dark:text-gray-400">
              Clearance Level:
            </span>
            <span className="font-medium text-[#d41b2b]">
              {user?.clearanceLevel ?? "-"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
