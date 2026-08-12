"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Eye, Edit } from "lucide-react";

interface Article {
  _id: string;
  title: string;
  status: string;
  summary: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function fetchArticles() {
    const token =
      sessionStorage.getItem("accessToken") ||
      localStorage.getItem("accessToken");
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/api/articles", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401 || res.status === 403) {
        sessionStorage.removeItem("accessToken");
        localStorage.removeItem("accessToken");
        router.push("/login");
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setArticles(data);
      } else {
        setError("Failed to load articles.");
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchArticles();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this article?")) return;
    const token =
      sessionStorage.getItem("accessToken") ||
      localStorage.getItem("accessToken");
    try {
      const res = await fetch(`http://localhost:4000/api/articles/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) fetchArticles();
      else alert("Failed to delete article.");
    } catch (err) {
      console.error(err);
      alert("Network error. Please try again.");
    }
  }

  if (loading)
    return (
      <div className="py-12 text-center text-gray-500 dark:text-gray-400">
        Loading articles...
      </div>
    );
  if (error)
    return (
      <div className="py-12 text-center text-red-600 dark:text-red-400">
        {" "}
        <p>{error}</p>{" "}
        <button
          onClick={() => {
            setLoading(true);
            setError(null);
            fetchArticles();
          }}
          className="mt-4 px-4 py-2 bg-[#d41b2b] hover:bg-[#b0101e] text-white rounded-lg transition"
        >
          Try Again
        </button>{" "}
      </div>
    );

  return (
    <div className="py-8 w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Articles
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage and publish blog posts
          </p>
        </div>
        <button
          onClick={() => router.push("/articles/new")}
          className="btn-preregister px-4 py-2 rounded flex items-center gap-2 bg-[#d41b2b] hover:bg-[#b0101e] transition text-white font-semibold shadow-sm"
        >
          <Plus className="h-4 w-4" /> New Article
        </button>
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10">
          <p className="text-gray-500 dark:text-white/40">No articles yet.</p>
          <button
            onClick={() => router.push("/articles/new")}
            className="mt-4 text-[#d41b2b] hover:underline block mx-auto font-medium"
          >
            Create your first article →
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
          <table className="w-full border-collapse">
            <thead className="bg-gray-50 dark:bg-white/5">
              <tr>
                <th className="text-left p-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Title
                </th>
                <th className="text-left p-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left p-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="text-left p-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {articles.map((article) => (
                <tr
                  key={article._id}
                  className="hover:bg-gray-50 dark:hover:bg-white/5 transition"
                >
                  <td className="p-4">
                    <div className="font-medium text-gray-900 dark:text-white">
                      {article.title}
                    </div>
                    {article.summary && (
                      <div className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-xs mt-0.5">
                        {article.summary}
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${article.status === "published" ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400" : article.status === "archived" ? "bg-gray-100 dark:bg-gray-800/30 text-gray-700 dark:text-gray-400" : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"}`}
                    >
                      {article.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-500 dark:text-gray-400">
                    {new Date(article.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          router.push(`/articles/${article._id}/edit`)
                        }
                        className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() =>
                          window.open(`/blog/${article.slug}`, "_blank")
                        }
                        className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(article._id)}
                        className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
