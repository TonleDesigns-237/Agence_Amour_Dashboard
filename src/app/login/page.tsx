"use client";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { Heart, User, Lock } from "lucide-react";

export default function LoginPage() {
  // 1. FIXED: BOTH fields start empty. No default "admin".
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 2. FIXED: useLayoutEffect prevents the "black screen/flash" before the redirect happens.
  const usernameRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    const token =
      localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken");
    if (token) {
      window.location.href = "/";
    }
  }, []);

  // Auto-focus the username input when the page is ready
  useEffect(() => {
    if (usernameRef.current) {
      usernameRef.current.focus();
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      const res = await fetch(`${apiUrl}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed.");
        setLoading(false);
        return;
      }

      if (data.accessToken) {
        localStorage.setItem("accessToken", data.accessToken);
        sessionStorage.setItem("accessToken", data.accessToken);

        const userData = JSON.stringify({
          username: data.username || username,
        });
        localStorage.setItem("user", userData);
        sessionStorage.setItem("user", userData);

        window.location.href = "/";
      } else {
        setError("Server did not return an access token.");
        setLoading(false);
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-br from-rose-50 via-white to-pink-50 dark:from-[rgb(26,10,10)] dark:via-[rgb(45,10,10)] dark:to-[rgb(212,27,43)] px-4 sm:px-6 lg:px-8">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.05)_0%,transparent_60%)] dark:bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.15)_0%,transparent_60%)] pointer-events-none" />
      <div className="fixed top-0 right-0 w-64 h-64 bg-rose-200/20 dark:bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-64 h-64 bg-pink-200/20 dark:bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-rose-100/80 dark:bg-white/10 border border-rose-200 dark:border-white/20 rounded-full text-rose-700 dark:text-white/90 text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-3 sm:mb-4">
            <Heart className="h-3 w-3 sm:h-4 sm:w-4 text-brand-red" />
            <span>Staff Portal</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Agence <span className="text-brand-red">Amour</span>
          </h1>
          <p className="text-gray-500 dark:text-white/50 text-xs sm:text-sm mt-0.5 sm:mt-1">
            CRM Staff Login
          </p>
        </div>

        <div className="bg-white/80 dark:bg-[rgb(26,26,26)]/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-white/10 shadow-xl shadow-rose-500/5 p-5 sm:p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30 text-red-600 dark:text-red-400 text-xs sm:text-sm px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-white/70 mb-1">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 dark:text-white/30" />
                <input
                  ref={usernameRef}
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all"
                  required
                  autoComplete="off"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-white/70 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 dark:text-white/30" />
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all"
                  required
                  autoComplete="off"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-preregister rounded-xl py-2.5 sm:py-3 text-sm sm:text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4 sm:h-5 sm:w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                  Logging in...
                </span>
              ) : (
                "Log In"
              )}
            </button>
          </form>

          <div className="mt-4 sm:mt-6 text-center">
            <p className="text-[10px] sm:text-xs text-gray-500 dark:text-white/30 leading-relaxed">
              Secure staff access only.
              <br />
              Unauthorized access is prohibited.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
