"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Calendar,
  FileText,
  ShieldAlert,
  CheckCircle2,
  Clock,
  CreditCard,
  X,
  Save,
  Download,
  RefreshCw,
} from "lucide-react";
import { API_URL } from "@/lib/api";

interface Registration {
  _id: string;
  name: string;
  phone: string;
  dob: string;
  address: string;
  email: string;
  profession: string;
  matrimonialSituation: string;
  children: number;
  height: number;
  weight: number;
  city: string;
  religion: string;
  personalSummary: string;
  passportPhoto: string;
  bodyPhoto: string;
  cv: string;
  pdfPath?: string;
  paymentStatus?: "paid" | "postponed";
  salespersonCode?: string;
  customerCode?: string;
  salespersonName?: string;
  paymentProof?: string;
  reviewedAt: string | null;
  createdAt: string;
}

export default function DashboardRegistrationsPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unauthorized, setUnauthorized] = useState(false);
  const [selectedReg, setSelectedReg] = useState<Registration | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const router = useRouter();

  const fetchRegistrations = useCallback(async () => {
    const token =
      localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken");
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/registrations`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 403) {
        setUnauthorized(true);
        setLoading(false);
        return;
      }
      if (res.status === 401) {
        localStorage.removeItem("accessToken");
        sessionStorage.removeItem("accessToken");
        router.push("/login");
        return;
      }
      if (!res.ok) throw new Error("Failed to load registrations");

      const data = await res.json();
      setRegistrations(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Could not load registrations.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchRegistrations();
  }, [fetchRegistrations]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchRegistrations();
    setIsRefreshing(false);
  };

  const handleUpdateRegistration = async () => {
    if (!selectedReg) return;
    setIsSaving(true);
    const updatedRegistration = { ...selectedReg };
    const token =
      localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken");

    try {
      const res = await fetch(
        `${API_URL}/api/registrations/${updatedRegistration._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updatedRegistration),
        },
      );

      if (res.ok) {
        setRegistrations((prev) =>
          prev.map((r) =>
            r._id === updatedRegistration._id ? updatedRegistration : r,
          ),
        );
        setTimeout(() => setSelectedReg(null), 500);
      } else {
        const errData = await res.json();
        alert(`Failed to update: ${errData.error || "Unknown error"}`);
      }
    } catch (err) {
      console.error("Network error:", err);
      alert("Network error while saving.");
    } finally {
      setIsSaving(false);
    }
  };


  const openPaymentProof = async (reg: Registration) => {
    const token =
      localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken");
    const res = await fetch(
      `${API_URL}/api/registrations/${reg._id}/payment-proof`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
    if (!res.ok) { alert("Could not load payment proof."); return; }
    const url = URL.createObjectURL(await res.blob());
    window.open(url, "_blank");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  if (loading)
    return (
      <div className="py-12 text-center text-gray-500 dark:text-gray-400">
        Loading registrations...
      </div>
    );
  if (unauthorized) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="max-w-md bg-white dark:bg-white/5 border border-red-200 dark:border-red-900/30 rounded-xl p-8 shadow-sm">
          <ShieldAlert className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Access Denied
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Only Level 2 (Manager) or Level 1 (Admin) roles can view
            registrations.
          </p>
        </div>
      </div>
    );
  }
  if (error)
    return (
      <div className="py-12 text-center text-red-600 dark:text-red-400">
        <p>{error}</p>
      </div>
    );

  return (
    <div className="py-8 w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Customers
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Click a registration to view full details.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 shadow-sm text-sm text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-white/10 transition disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </button>

          <div className="flex items-center gap-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 shadow-sm">
            <User className="h-4 w-4 text-[#d41b2b]" />
            <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">
              {registrations.length} Total
            </span>
          </div>
        </div>
      </div>

      {registrations.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10">
          <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-white/40 text-lg font-medium">
            No Registrations Yet
          </p>
          <p className="text-sm text-gray-400 dark:text-white/30">
            New pre-enrollments will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {registrations.map((reg) => (
            <div
              key={reg._id}
              onClick={() => setSelectedReg(reg)}
              className="group relative bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6 hover:shadow-md dark:hover:shadow-white/5 transition-all duration-200 cursor-pointer"
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <User className="h-4 w-4 text-gray-400" />
                    <h3 className="font-medium text-gray-900 dark:text-white truncate text-lg">
                      {reg.name}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${reg.salespersonCode ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800" : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800"}`}
                    >
                      <CreditCard className="h-3 w-3" />
                      {reg.customerCode ? `${reg.customerCode} · ${reg.salespersonName}` : reg.salespersonName ? `${reg.salespersonName} · ${reg.salespersonCode}` : "Unassigned"}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 mt-2 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> DOB: {reg.dob}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {reg.city}
                    </span>
                    <span className="flex items-center gap-1">
                      <FileText className="h-3 w-3" /> {reg.profession}
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> {reg.phone}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-1 text-xs text-gray-400 whitespace-nowrap pt-1 md:pt-0">
                    <Calendar className="h-3 w-3" />
                    {new Date(reg.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                  {reg.pdfPath && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(`${API_URL}/${reg.pdfPath}`, "_blank");
                      }}
                      className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-1 font-medium"
                    >
                      <Download className="h-3 w-3" /> Download PDF
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedReg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-white/10 rounded-2xl max-w-2xl w-full p-8 shadow-2xl max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedReg(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 dark:hover:text-white transition"
            >
              <X className="h-6 w-6" />
            </button>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {selectedReg.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400 mb-6 border-b border-gray-200 dark:border-white/10 pb-6">
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  Email:
                </span>{" "}
                {selectedReg.email}
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  Phone:
                </span>{" "}
                {selectedReg.phone}
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  DOB:
                </span>{" "}
                {selectedReg.dob}
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  City:
                </span>{" "}
                {selectedReg.city}
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  Profession:
                </span>{" "}
                {selectedReg.profession}
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  Customer Code:
                </span>{" "}
                {selectedReg.customerCode || "None"}
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  Salesperson:
                </span>{" "}
                {selectedReg.salespersonName || "Unassigned"}
                {selectedReg.salespersonCode ? ` (${selectedReg.salespersonCode})` : ""}
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  Payment Proof:
                </span>{" "}
                {selectedReg.paymentProof ? (
                  <button onClick={() => openPaymentProof(selectedReg)} className="text-[#d41b2b] hover:underline font-medium">
                    View Payment Proof
                  </button>
                ) : "None"}
              </div>
              <div className="md:col-span-2">
                <span className="font-semibold text-gray-900 dark:text-white">
                  Address:
                </span>{" "}
                {selectedReg.address}
              </div>
              <div className="md:col-span-2">
                <span className="font-semibold text-gray-900 dark:text-white">
                  Summary:
                </span>{" "}
                {selectedReg.personalSummary}
              </div>
              <div className="md:col-span-2">
                <span className="font-semibold text-gray-900 dark:text-white">
                  Files:
                </span>

                {/* ✅ FIXED: Directly from API (No split/pop needed since backend saves clean paths) */}
                <a
                  href={`${API_URL}/${selectedReg.passportPhoto}`}
                  target="_blank"
                  className="text-[#d41b2b] hover:underline block"
                >
                  View Passport
                </a>
                <a
                  href={`${API_URL}/${selectedReg.bodyPhoto}`}
                  target="_blank"
                  className="text-[#d41b2b] hover:underline block"
                >
                  View Body Photo
                </a>
                <a
                  href={`${API_URL}/${selectedReg.cv}`}
                  target="_blank"
                  className="text-[#d41b2b] hover:underline block"
                >
                  View CV
                </a>

                {/* ✅ Download PDF */}
                {selectedReg.pdfPath && (
                  <a
                    href={`${API_URL}/${selectedReg.pdfPath}`}
                    target="_blank"
                    className="text-blue-600 hover:underline block mt-1"
                  >
                    Download Registration PDF
                  </a>
                )}
              </div>
            </div>
            <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-white/10">
              <button
                onClick={handleUpdateRegistration}
                disabled={isSaving}
                className="bg-[#d41b2b] hover:bg-[#b0101e] text-white px-6 py-2 rounded-lg font-medium text-sm transition disabled:opacity-50 flex items-center gap-2"
              >
                <Save className="h-4 w-4" />
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
