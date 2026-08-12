"use client";

import { useState } from "react";
import { Download, Upload, CheckCircle2, AlertCircle } from "lucide-react";

export default function BackupsPage() {
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const getToken = () =>
    localStorage.getItem("accessToken") ||
    sessionStorage.getItem("accessToken");

  const handleExport = async () => {
    setIsExporting(true);
    setStatus(null);
    const token = getToken();

    try {
      const res = await fetch("http://localhost:4000/api/backup/export", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Export request failed");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `agence-amour-backup-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      setStatus({
        type: "success",
        message: "Database compiled and downloaded successfully!",
      });
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message: "Failed to generate database export.",
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    setStatus(null);
    const token = getToken();

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const backupData = JSON.parse(event.target?.result as string);

        const res = await fetch("http://localhost:4000/api/backup/import", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(backupData),
        });

        const result = await res.json();

        if (res.ok) {
          setStatus({
            type: "success",
            message: `Data successfully imported! Appended ${result.articlesImported} articles.`,
          });
        } else {
          setStatus({
            type: "error",
            message: result.error || "Failed to process import.",
          });
        }
      } catch (err) {
        console.error(err);
        setStatus({
          type: "error",
          message: "Invalid JSON backup file or corruption detected.",
        });
      } finally {
        setIsImporting(false);
        e.target.value = "";
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          Backup & Restore Center
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Manage database records and trigger instant system states
        </p>
      </div>

      {status && (
        <div
          className={`mb-6 p-4 rounded-lg border flex items-start gap-3 ${
            status.type === "success"
              ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400"
              : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400"
          }`}
        >
          <div className="mt-0.5">
            {status.type === "success" ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <AlertCircle className="h-5 w-5" />
            )}
          </div>
          <p className="text-sm">{status.message}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Export Column */}
        <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-8 shadow-sm flex flex-col">
          <div className="mb-4 flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
              <Download className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              Export Live Data
            </h2>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex-1">
            Compile all current blog posts, URL slugs, media path links, and
            contact logs into a portable backup file.
          </p>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isExporting ? "Compiling Backup..." : "Export JSON Backup"}
          </button>
        </div>

        {/* Import Column */}
        <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-8 shadow-sm flex flex-col">
          <div className="mb-4 flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
              <Upload className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              Import & Restore Data
            </h2>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex-1">
            Upload an existing backup JSON file. The system will parse and
            safely append new articles and contacts without duplicates.
          </p>
          <div className="relative w-full">
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              disabled={isImporting}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed z-10"
            />
            <div className="w-full py-3 px-4 bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-center text-sm text-gray-500 dark:text-gray-400 hover:border-purple-500 dark:hover:border-purple-500 transition pointer-events-none">
              {isImporting ? "Processing Import..." : "Upload & Restore Backup"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
