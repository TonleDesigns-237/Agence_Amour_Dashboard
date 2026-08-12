"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, PlusCircle } from "lucide-react";

export default function NewArticlePage() {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [body, setBody] = useState("");

  // --- Category State ---
  const [availableCategories, setAvailableCategories] = useState<string[]>([
    "Matchmaking",
    "Dating Advice",
    "Success Stories",
  ]);
  const [category, setCategory] = useState("Matchmaking");
  const [newCategoryInput, setNewCategoryInput] = useState("");

  const [status, setStatus] = useState("draft");
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);

  // --- Date & Time Scheduler ---
  const [scheduledAt, setScheduledAt] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Logic to add a new category on the fly
  const handleAddCategory = () => {
    const trimmed = newCategoryInput.trim();
    if (!trimmed) return;
    if (!availableCategories.includes(trimmed)) {
      setAvailableCategories((prev) => [...prev, trimmed]);
    }
    setCategory(trimmed);
    setNewCategoryInput("");
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const token =
      localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken");
    if (!token) {
      setError("No active session found. Please log in.");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("body", body);
    formData.append("summary", summary || body.substring(0, 150));
    formData.append("category", category);
    formData.append("status", status);

    if (scheduledAt) {
      formData.append("scheduledAt", new Date(scheduledAt).toISOString());
    }

    if (thumbnail) {
      formData.append("thumbnail", thumbnail);
    }

    if (video) {
      formData.append("media", video);
    }

    try {
      const res = await fetch("http://localhost:4000/api/articles", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (res.ok) {
        router.push("/articles");
      } else {
        const errData = await res.json();
        setError(errData.error || "Failed to create the article.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setError(
        "Network error. Please verify your Express API is running on Port 4000.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-10 sm:px-6 lg:px-30 py-8">
      <button
        onClick={() => router.push("/articles")}
        className="flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 transition"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to articles
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">New Article</h1>
        <p className="text-gray-400 mt-1">
          Compose and publish a new post to the public blog
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-900/30 border border-red-800 rounded-lg text-red-300 text-sm">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6"
      >
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Article Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-gray-950 border border-gray-800 focus:border-amber-500 text-white p-3 rounded-lg outline-none transition text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Brief Summary (SEO Description)
          </label>
          <input
            type="text"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full bg-gray-950 border border-gray-800 focus:border-amber-500 text-white p-3 rounded-lg outline-none transition text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Article Body (Markdown or Rich Text)
          </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full bg-gray-950 border border-gray-800 focus:border-amber-500 text-white p-3 rounded-lg h-56 outline-none transition text-sm resize-none"
            required
          />
        </div>

        {/* --- ALIGNED 3-COLUMN GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* COLUMN 1: Category with Add New feature below it */}
          <div className="flex flex-col gap-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 focus:border-amber-500 text-white p-3 rounded-lg outline-none transition text-sm"
            >
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {/* New Category Input aligned directly underneath the dropdown */}
            <div className="flex gap-2 mt-1">
              <input
                type="text"
                placeholder="New Category"
                value={newCategoryInput}
                onChange={(e) => setNewCategoryInput(e.target.value)}
                className="flex-1 bg-gray-950 border border-gray-800 focus:border-amber-500 text-white p-3 rounded-lg outline-none transition text-sm"
              />
              <button
                type="button"
                onClick={handleAddCategory}
                /* HARMONIZED: Now uses the exact same styling as the Create Article button */
                className="btn-preregister px-4 py-3 rounded-lg transition shadow-lg bg-[#d41b2b] hover:bg-[#b0101e] text-white flex-shrink-0"
                title="Add Category"
              >
                <PlusCircle className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* COLUMN 2: Publish Status */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Publish Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 focus:border-amber-500 text-white p-3 rounded-lg outline-none transition text-sm"
            >
              <option value="draft">Draft (Private)</option>
              <option value="published">Published (Public)</option>
            </select>
          </div>

          {/* COLUMN 3: Schedule Date (Handles Date AND Hour) */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Schedule Publish (Date & Time)
            </label>
            <input
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 focus:border-amber-500 text-white p-3 rounded-lg outline-none transition text-sm"
            />
          </div>
        </div>

        {/* 2-Column Grid for Files */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Cover Thumbnail Image
            </label>
            <div className="border border-dashed border-gray-800 rounded-lg p-4 bg-gray-950/40 text-center hover:border-amber-500/50 transition">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
                className="w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gray-800 file:text-white hover:file:bg-gray-700 cursor-pointer"
              />
            </div>
          </div>

          {/* Video WebM Uploader */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Video Media (.webm)
            </label>
            <div className="border border-dashed border-gray-800 rounded-lg p-4 bg-gray-950/40 text-center hover:border-amber-500/50 transition">
              <input
                type="file"
                accept="video/webm"
                onChange={(e) => setVideo(e.target.files?.[0] || null)}
                className="w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gray-800 file:text-white hover:file:bg-gray-700 cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-preregister px-6 py-3 rounded-lg font-medium text-sm transition shadow-lg bg-[#d41b2b] hover:bg-[#b0101e] disabled:opacity-50 disabled:cursor-not-allowed text-white"
          >
            {isSubmitting ? "Creating Article..." : "Create Article"}
          </button>
        </div>
      </form>
    </div>
  );
}
