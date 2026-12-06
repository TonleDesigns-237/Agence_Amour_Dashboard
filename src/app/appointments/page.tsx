"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Plus,
  Trash2,
  Clock,
  ShieldAlert,
  User,
  Mail,
} from "lucide-react";
import { API_URL } from "@/lib/api";

interface Appointment {
  _id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  status: "scheduled" | "completed" | "cancelled";
  notes: string;
  registration: { _id: string; name: string };
}

interface RegistrationOption {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationOption[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [registrationId, setRegistrationId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [notes, setNotes] = useState("");
  const [notifyClient, setNotifyClient] = useState(true);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [unauthorized, setUnauthorized] = useState(false);
  const router = useRouter();

  const getToken = () =>
    localStorage.getItem("accessToken") ||
    sessionStorage.getItem("accessToken");

  async function fetchAppointments() {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }
    try {
      const res = await fetch(`${API_URL}/api/appointments`, {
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
      if (res.ok) setAppointments(await res.json());
    } catch (err) {
      console.error("Failed to fetch appointments:", err);
    } finally {
      setLoading(false);
    }
  }

  async function fetchRegistrations() {
    const token = getToken();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/api/registrations`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) setRegistrations(await res.json());
    } catch (err) {
      console.error("Failed to fetch registrations:", err);
    }
  }

  useEffect(() => {
    fetchAppointments();
    fetchRegistrations();
  }, []);

  function resetForm() {
    setRegistrationId("");
    setDate("");
    setTime("10:00");
    setNotes("");
    setNotifyClient(true);
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const token = getToken();

    try {
      const res = await fetch(`${API_URL}/api/appointments`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          registrationId,
          date: date || undefined,
          time,
          notes,
          notifyClient,
        }),
      });

      if (res.ok) {
        setShowForm(false);
        resetForm();
        await fetchAppointments();
      } else {
        const errData = await res.json();
        alert(
          `Failed to create appointment: ${errData.error || "Unknown error"}`,
        );
      }
    } catch (err) {
      console.error("Network error creating appointment:", err);
      alert("Network error while creating appointment.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this appointment?")) return;
    const token = getToken();
    await fetch(`${API_URL}/api/appointments/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    await fetchAppointments();
  }

  if (loading)
    return (
      <div className="py-12 text-center text-gray-500 dark:text-gray-400">
        Loading appointments...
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
            Only Level 2 (Manager) or Level 1 (Admin) roles can manage
            appointments.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Appointments
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Schedule and manage RDV appointments for pre-enrolled clients.
          </p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm);
            if (showForm) resetForm();
          }}
          className="btn-preregister px-4 py-2 rounded flex items-center gap-2 bg-[#d41b2b] hover:bg-[#b0101e] transition text-white font-semibold shadow-sm text-sm"
        >
          <Plus className="h-4 w-4" /> {showForm ? "Cancel" : "New Appointment"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6 mb-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Client <span className="text-[#d41b2b]">*</span>
            </label>
            <select
              value={registrationId}
              onChange={(e) => setRegistrationId(e.target.value)}
              className="w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:border-[#d41b2b] p-2.5 rounded-lg outline-none text-sm text-gray-900 dark:text-white transition"
              required
            >
              <option value="">Select a registered client...</option>
              {registrations.map((reg) => (
                <option key={reg._id} value={reg._id}>
                  {reg.name} — {reg.email}
                </option>
              ))}
            </select>
            {registrations.length === 0 && (
              <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-1">
                No registrations found. Clients must pre-register before you can
                schedule appointments.
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Date <span className="text-[#d41b2b]">*</span>
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:border-[#d41b2b] p-2.5 rounded-lg outline-none text-sm text-gray-900 dark:text-white transition"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Time <span className="text-[#d41b2b]">*</span>
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:border-[#d41b2b] p-2.5 rounded-lg outline-none text-sm text-gray-900 dark:text-white transition"
              required
            />
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Notes
            </label>
            <input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional notes for the appointment..."
              className="w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:border-[#d41b2b] p-2.5 rounded-lg outline-none text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/30 transition"
            />
          </div>

          <label className="md:col-span-2 flex items-center gap-3 cursor-pointer p-3 border border-gray-200 dark:border-white/10 rounded-lg bg-white dark:bg-black/40 hover:border-[#d41b2b] transition">
            <input
              type="checkbox"
              checked={notifyClient}
              onChange={(e) => setNotifyClient(e.target.checked)}
              className="h-4 w-4 text-[#d41b2b] focus:ring-[#d41b2b]"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#d41b2b]" />
              Send the client an appointment confirmation email
            </span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="btn-preregister col-span-1 md:col-span-2 py-2.5 rounded-lg font-medium text-sm transition shadow-sm bg-[#d41b2b] hover:bg-[#b0101e] text-white disabled:opacity-50"
          >
            {submitting ? "Creating..." : "Create Appointment"}
          </button>
        </form>
      )}

      <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full border-collapse">
          <thead className="bg-gray-50 dark:bg-white/5">
            <tr>
              <th className="text-left p-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Client
              </th>
              <th className="text-left p-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Date &amp; Time
              </th>
              <th className="text-left p-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="text-left p-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {appointments.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="p-8 text-center text-gray-500 dark:text-gray-400 text-sm"
                >
                  No appointments scheduled yet.
                </td>
              </tr>
            ) : (
              appointments.map((apt) => (
                <tr
                  key={apt._id}
                  className="hover:bg-gray-50 dark:hover:bg-white/5 transition"
                >
                  <td className="p-4">
                    <div className="font-medium text-gray-900 dark:text-white flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-gray-400" />
                      {apt.name}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mt-0.5">
                      <Mail className="h-3 w-3" />
                      {apt.email}
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-[#d41b2b]" />
                      {new Date(apt.date).toLocaleDateString("fr-FR")}
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Clock className="h-3 w-3 text-[#d41b2b]" />
                      {apt.time}
                    </div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${apt.status === "scheduled" ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800" : apt.status === "completed" ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800" : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800"}`}
                    >
                      {apt.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleDelete(apt._id)}
                      className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition flex items-center gap-1 text-xs font-medium"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
