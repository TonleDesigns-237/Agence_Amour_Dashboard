"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldAlert, Plus, Pencil, Trash2, X, Lock } from "lucide-react";

interface StaffMember {
  _id: string;
  username: string;
  email: string;
  clearanceLevel: 1 | 2 | 3;
  permissions: string[];
  isProtected: boolean;
}

export default function StaffPage() {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [myClearance, setMyClearance] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    clearanceLevel: 1,
    permissions: "",
  });

  const getToken = () =>
    localStorage.getItem("accessToken") ||
    sessionStorage.getItem("accessToken");

  async function fetchStaff() {
    const token = getToken();
    if (!token) return;

    try {
      const res = await fetch("http://localhost:4000/api/staff", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 403 || res.status === 401) {
        setUnauthorized(true);
        setLoading(false);
        return;
      }

      if (res.ok) {
        const data = await res.json();
        setStaff(data);

        const currentUserStorage =
          sessionStorage.getItem("user") || localStorage.getItem("user");
        if (currentUserStorage) {
          const parsed = JSON.parse(currentUserStorage);
          const myUser = data.find(
            (s: StaffMember) => s.username === parsed.username,
          );
          if (myUser) {
            setMyClearance(myUser.clearanceLevel);
          }
        }
      } else {
        setError("Failed to load staff list.");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Network error. Verify Express API is active.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStaff();
  }, []);

  const isRestricted = myClearance === 3;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isRestricted) {
      alert("You do not have permission to perform this action.");
      return;
    }

    const token = getToken();
    if (!token) return;

    const permissionsArray = formData.permissions
      .split(",")
      .map((p) => p.trim())
      .filter((p) => p);
    const payload = {
      username: formData.username,
      email: formData.email,
      clearanceLevel: Number(formData.clearanceLevel),
      permissions: permissionsArray,
      ...(editingId ? {} : { password: formData.password }),
    };

    try {
      const url = editingId
        ? `http://localhost:4000/api/staff/${editingId}`
        : "http://localhost:4000/api/staff";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const updatedStaff = await res.json();
        if (editingId) {
          setStaff((prev) =>
            prev.map((s) => (s._id === editingId ? updatedStaff : s)),
          );
          setEditingId(null);
        } else {
          setStaff((prev) => [...prev, updatedStaff]);
        }
        setFormData({
          username: "",
          email: "",
          password: "",
          clearanceLevel: 1,
          permissions: "",
        });
      } else {
        const errorData = await res.json();
        alert(`Error: ${errorData.error || "Something went wrong"}`);
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("Failed to save staff member.");
    }
  }

  async function handleDelete(
    id: string,
    isProtected: boolean,
    targetUsername: string,
  ) {
    if (isRestricted) {
      alert("You do not have permission to perform this action.");
      return;
    }
    if (isProtected) {
      alert("This account is protected and cannot be deleted.");
      return;
    }
    if (
      !confirm(
        `Are you sure you want to permanently delete user "${targetUsername}"?`,
      )
    )
      return;

    const token = getToken();
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:4000/api/staff/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setStaff((prev) => prev.filter((s) => s._id !== id));
        alert(`User "${targetUsername}" deleted.`);

        const currentUser =
          sessionStorage.getItem("user") || localStorage.getItem("user");
        if (currentUser) {
          try {
            const parsedUser = JSON.parse(currentUser);
            if (parsedUser.username === targetUsername) {
              localStorage.removeItem("accessToken");
              localStorage.removeItem("user");
              sessionStorage.removeItem("accessToken");
              sessionStorage.removeItem("user");
              window.location.href = "/login";
            }
          } catch (e) {}
        }
      } else {
        const errorData = await res.json();
        alert(`Error: ${errorData.error || "Failed to delete"}`);
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete staff member.");
    }
  }

  const handleEdit = (staffMember: StaffMember) => {
    if (isRestricted) {
      alert("You do not have permission to perform this action.");
      return;
    }
    setEditingId(staffMember._id);
    setFormData({
      username: staffMember.username,
      email: staffMember.email,
      password: "",
      clearanceLevel: staffMember.clearanceLevel,
      permissions: staffMember.permissions.join(", "),
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      username: "",
      email: "",
      password: "",
      clearanceLevel: 1,
      permissions: "",
    });
  };

  if (loading)
    return (
      <div className="py-12 text-center text-gray-500 dark:text-gray-400">
        Loading staff panel...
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
            You do not possess the required credentials to access the internal
            directory.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12 text-center text-red-600 dark:text-red-400">
        <p>{error}</p>
        <button
          onClick={() => {
            setLoading(true);
            setError(null);
            fetchStaff();
          }}
          className="mt-4 px-4 py-2 bg-[#d41b2b] hover:bg-[#b0101e] text-white rounded-lg transition"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="py-8 w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Staff Management
        </h1>
      </div>

      {isRestricted && (
        <div className="mb-6 p-4 bg-yellow-900/30 border border-yellow-800 rounded-lg text-yellow-300 text-sm flex items-center gap-3">
          <Lock className="h-4 w-4" />
          <span>
            Your clearance level (Level 3) restricts you from modifying staff
            records. Contact an administrator.
          </span>
        </div>
      )}

      <div
        className={`bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6 mb-8 shadow-sm ${isRestricted ? "opacity-50 pointer-events-none" : ""}`}
      >
        <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
          {editingId ? (
            <>
              <Pencil className="h-4 w-4 text-blue-500" /> Edit Staff Member
            </>
          ) : (
            <>
              <Plus className="h-4 w-4 text-[#d41b2b]" /> Add New Staff Member
            </>
          )}
        </h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
              Username
            </label>
            <input
              type="text"
              required
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
              className="w-full bg-gray-50 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white p-2.5 rounded-lg outline-none text-sm focus:border-[#d41b2b]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full bg-gray-50 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white p-2.5 rounded-lg outline-none text-sm focus:border-[#d41b2b]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
              Password
            </label>
            <input
              type="password"
              required={!editingId}
              placeholder={editingId ? "Leave blank to keep current" : ""}
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="w-full bg-gray-50 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white p-2.5 rounded-lg outline-none text-sm focus:border-[#d41b2b]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
              Clearance Level
            </label>
            <select
              value={formData.clearanceLevel}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  clearanceLevel: Number(e.target.value) as 1 | 2 | 3,
                })
              }
              className="w-full bg-gray-50 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white p-2.5 rounded-lg outline-none text-sm focus:border-[#d41b2b]"
            >
              <option value={1}>1 (Admin)</option>
              <option value={2}>2 (Manager)</option>
              <option value={3}>3 (Staff)</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
              Permissions (Comma separated)
            </label>
            <input
              type="text"
              value={formData.permissions}
              onChange={(e) =>
                setFormData({ ...formData, permissions: e.target.value })
              }
              placeholder="e.g. read, write, delete"
              className="w-full bg-gray-50 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white p-2.5 rounded-lg outline-none text-sm focus:border-[#d41b2b]"
            />
          </div>
          <div className="md:col-span-2 pt-2 flex gap-3">
            <button
              type="submit"
              className="bg-[#d41b2b] hover:bg-[#b0101e] text-white px-6 py-2.5 rounded-lg font-medium text-sm transition shadow-sm"
            >
              {editingId ? "Update Staff" : "Create Staff"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-2.5 rounded-lg font-medium text-sm transition hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center gap-2"
              >
                <X className="h-4 w-4" /> Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-white/10">
          <thead className="bg-gray-50 dark:bg-white/5">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Username
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Clearance
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Permissions
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-transparent divide-y divide-gray-200 dark:divide-white/10">
            {staff.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-8 text-center text-gray-500 dark:text-gray-400"
                >
                  No staff members found.
                </td>
              </tr>
            ) : (
              staff.map((s) => (
                <tr key={s._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                    {s.username}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {s.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    Level {s.clearanceLevel}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {s.permissions?.join(", ") || "None"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleEdit(s)}
                      className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mr-4"
                      disabled={s.isProtected || isRestricted}
                    >
                      <Pencil className="h-4 w-4 inline-block" />
                    </button>
                    <button
                      onClick={() =>
                        handleDelete(s._id, s.isProtected, s.username)
                      }
                      className={`${s.isProtected || isRestricted ? "text-gray-400 cursor-not-allowed" : "text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"}`}
                      disabled={s.isProtected || isRestricted}
                    >
                      <Trash2 className="h-4 w-4 inline-block" />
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
