"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Plus, ShieldAlert, Ticket } from "lucide-react";
import { API_URL } from "@/lib/api";

interface SalespersonCode {
  _id: string;
  code: string;
  salespersonName: string;
  active: boolean;
  createdAt: string;
}

export default function SalesCodesPage() {
  const [codes, setCodes] = useState<SalespersonCode[]>([]);
  const [salespersonName, setSalespersonName] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [unauthorized, setUnauthorized] = useState(false);
  const [copied, setCopied] = useState("");
  const router = useRouter();

  const token = () =>
    localStorage.getItem("accessToken") || sessionStorage.getItem("accessToken");

  const load = useCallback(async () => {
    if (!token()) { router.push("/login"); return; }
    try {
      const res = await fetch(`${API_URL}/api/salesperson-codes`, {
        headers: { Authorization: `Bearer ${token()}` },
      });
      if (res.status === 403) { setUnauthorized(true); return; }
      if (res.status === 401) { router.push("/login"); return; }
      if (!res.ok) throw new Error("Failed to load salesperson codes.");
      setCodes(await res.json());
      setError("");
    } catch {
      setError("Could not load salesperson codes.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => { load(); }, [load]);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!salespersonName.trim()) return;
    setCreating(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/salesperson-codes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: JSON.stringify({ salespersonName: salespersonName.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create code.");
      setCodes((prev) => [data, ...prev]);
      setSalespersonName("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create code.");
    } finally {
      setCreating(false);
    }
  };

  const copy = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(""), 2000);
  };

  if (loading) return <div className="py-12 text-center text-gray-500">Loading salesperson codes...</div>;

  if (unauthorized) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="max-w-md bg-white dark:bg-white/5 border border-red-200 dark:border-red-900/30 rounded-xl p-8 shadow-sm">
          <ShieldAlert className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Only Level 1 (Admin) can manage salesperson codes.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 w-full">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
        <Ticket className="h-6 w-6 text-[#d41b2b]" /> Sales Codes
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 mb-6">
        Create a code for each salesperson. Customers must enter it on signup.
      </p>

      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={create} className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6 mb-6 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={salespersonName}
          onChange={(e) => setSalespersonName(e.target.value)}
          placeholder="Salesperson name"
          maxLength={120}
          className="flex-1 bg-gray-50 dark:bg-black/40 border border-gray-300 dark:border-white/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#d41b2b] text-gray-900 dark:text-white"
          required
        />
        <button
          type="submit"
          disabled={creating}
          className="bg-[#d41b2b] hover:bg-[#b0101e] text-white px-6 py-3 rounded-xl font-medium text-sm transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <Plus className="h-4 w-4" />
          {creating ? "Creating..." : "Create Code"}
        </button>
      </form>

      {codes.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10">
          <Ticket className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg font-medium">No Salesperson Codes Yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {codes.map((item) => (
            <div key={item._id} className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{item.salespersonName}</p>
                <p className="text-sm font-mono text-[#d41b2b]">{item.code}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(item.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-2 py-0.5 rounded-full text- font-bold uppercase tracking-wider ${item.active ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800" : "bg-gray-100 dark:bg-white/10 text-gray-500 border border-gray-200 dark:border-white/10"}`}>
                  {item.active ? "Active" : "Inactive"}
                </span>
                <button onClick={() => copy(item.code)} className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 font-medium">
                  <Copy className="h-3.5 w-3.5" />
                  {copied === item.code ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
