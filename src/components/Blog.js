import React, { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "./Navbar";
import { API_BASE } from "../config";

function Blog() {
  const [blogData, setBlogData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  const getBlogData = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/getdata/${id}`);
      if (res.ok) {
        const data = await res.json();
        setBlogData(data);
      }
    } catch (error) {
      console.error("Failed to fetch blog:", error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    getBlogData();
  }, [getBlogData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!blogData) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-slate-300">
        <h2 className="text-2xl font-bold mb-4">Blog not found</h2>
        <Link to="/blogs" className="text-indigo-400 hover:text-indigo-300 underline">Back to blogs</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-indigo-500/30">
      <Navbar />
      <div className="max-w-3xl mx-auto mt-12 px-6 pb-20">
        <Link to="/blogs" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-indigo-400 mb-8 transition-colors">
          &larr; Back to articles
        </Link>
        <article className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-8 lg:p-12 shadow-2xl backdrop-blur-sm">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-8 leading-tight">
            {blogData.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-slate-400 mb-6">
            <span className="px-3 py-1 rounded-full bg-slate-900/60 border border-slate-700/60">
              By {blogData.createdBy || "Unknown"}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-900/60 border border-slate-700/60">
              Views: {blogData.viewCount ?? 0}
            </span>
            {blogData.createdAt && (
              <span className="px-3 py-1 rounded-full bg-slate-900/60 border border-slate-700/60">
                Published: {new Date(blogData.createdAt).toLocaleDateString()}
              </span>
            )}
          </div>
          <div className="prose prose-invert prose-lg max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap">
            {blogData.body}
          </div>
        </article>
      </div>
    </div>
  );
}

export default Blog;
