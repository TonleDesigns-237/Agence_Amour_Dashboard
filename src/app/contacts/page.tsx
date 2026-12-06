"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Mail,
  CheckCircle,
  AlertCircle,
  User,
  Calendar,
  ShieldAlert,
  X,
  Download,
  RefreshCw,
} from "lucide-react";
import { API_URL } from "@/lib/api";

interface Contact {
  _id: string;
  name: string;
  email: string;
  phone: string;
  title: string;
  message: string;
  status: "unread" | "read";
  pdfPath?: string;
  createdAt: string;
}

export default function DashboardContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unauthorized, setUnauthorized] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const router = useRouter();

  const fetchContacts = useCallback(async () => {
    const token =
      localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken");
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/contacts`, {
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
      if (!res.ok) throw new Error("Failed to load messages");

      const data = await res.json();
      setContacts(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching contacts:", err);
      setError("Could not load contact messages.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchContacts();
    setIsRefreshing(false);
  };

  const markAsRead = async (id: string) => {
    const token =
      localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken");
    try {
      await fetch(`${API_URL}/api/contacts/${id}/read`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      });
      setContacts((prev) =>
        prev.map((c) => (c._id === id ? { ...c, status: "read" } : c)),
      );
    } catch (err) {
      console.error("Failed to mark as read:", err);
    }
  };

  const handleOpen = (contact: Contact) => {
    setSelectedContact(contact);
    if (contact.status === "unread") markAsRead(contact._id);
  };

  // ✅ ULTIMATE FIX: Always breaks down to the filename and uses the API domain
  const getPdfDownloadUrl = (pdfPath: string) => {
    const fileName = pdfPath.split("/").pop();
    return `${API_URL}/uploads/pdfs/${fileName}`;
  };

  if (loading)
    return (
      <div className="py-12 text-center text-gray-500 dark:text-gray-400">
        Loading inbox messages...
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
            Only Level 2 (Manager) or Level 1 (Admin) roles can view contact
            messages.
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

  const unreadCount = contacts.filter((c) => c.status === "unread").length;

  return (
    <div className="py-8 w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Contact Inbox
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Click a message to view its full details.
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
            <Mail className="h-4 w-4 text-[#d41b2b]" />
            <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">
              {unreadCount} Unread
            </span>
          </div>
        </div>
      </div>

      {contacts.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10">
          <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-white/40 text-lg font-medium">
            Inbox Empty
          </p>
          <p className="text-sm text-gray-400 dark:text-white/30">
            No contact form submissions yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {contacts.map((contact) => (
            <div
              key={contact._id}
              onClick={() => handleOpen(contact)}
              className={`group relative bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6 hover:shadow-md dark:hover:shadow-white/5 transition-all duration-200 cursor-pointer ${contact.status === "unread" ? "border-l-4 border-l-[#d41b2b] bg-rose-50/30 dark:bg-rose-900/10" : "opacity-90 hover:opacity-100"}`}
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <User className="h-4 w-4 text-gray-400" />
                    <h3 className="font-medium text-gray-900 dark:text-white truncate">
                      {contact.name}
                    </h3>
                    {contact.status === "unread" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#d41b2b]/10 text-[#d41b2b] border border-[#d41b2b]/20">
                        <AlertCircle className="h-3 w-3" /> New
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800">
                        <CheckCircle className="h-3 w-3" /> Read
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <Mail className="h-3 w-3 inline-block mr-1" />{" "}
                    {contact.email}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {contact.message}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-1 text-xs text-gray-400 whitespace-nowrap pt-1 md:pt-0">
                    <Calendar className="h-3 w-3" />
                    {new Date(contact.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                  {contact.pdfPath && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(
                          getPdfDownloadUrl(contact.pdfPath!),
                          "_blank",
                        );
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

      {selectedContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-white/10 rounded-2xl max-w-2xl w-full p-8 shadow-2xl max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedContact(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 dark:hover:text-white transition"
            >
              <X className="h-6 w-6" />
            </button>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {selectedContact.title || "General Inquiry"}
            </h2>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6 border-b border-gray-200 dark:border-white/10 pb-4">
              <p>
                <span className="font-semibold text-gray-900 dark:text-white">
                  From:
                </span>{" "}
                {selectedContact.name} ({selectedContact.email})
              </p>
              <p>
                <span className="font-semibold text-gray-900 dark:text-white">
                  Phone:
                </span>{" "}
                {selectedContact.phone || "N/A"}
              </p>
              <p>
                <span className="font-semibold text-gray-900 dark:text-white">
                  Received:
                </span>{" "}
                {new Date(selectedContact.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 leading-relaxed">
              {selectedContact.message}
            </div>

            {selectedContact.pdfPath && (
              <div className="mt-6 pt-4 border-t border-gray-200 dark:border-white/10">
                <a
                  href={getPdfDownloadUrl(selectedContact.pdfPath)}
                  target="_blank"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
                >
                  <Download className="h-4 w-4" /> Download PDF
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
