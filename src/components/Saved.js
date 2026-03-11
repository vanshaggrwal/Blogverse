import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { API_BASE } from "../config";

function Saved() {
  const [savedBlogs, setSavedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const getData = useCallback(async () => {
    try {
      const token = JSON.parse(localStorage.getItem("token2"));
      const res = await fetch(`${API_BASE}/savedblogs`, {
        headers: {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
      });
      if (res.ok) {
        const { articles } = await res.json();
        setSavedBlogs(articles);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getData();
  }, [getData]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-indigo-500/30">
      <Navbar />
      <div className="max-w-4xl mx-auto mt-12 px-4 sm:px-6 lg:px-8 pb-20">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400 mb-8">
          Saved Articles
        </h1>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          </div>
        ) : savedBlogs.length === 0 ? (
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-12 text-center shadow-lg">
            <h2 className="text-2xl font-bold text-slate-300 mb-4">No saved articles yet</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
              Articles you bookmark will appear here so you can easily read them later.
            </p>
            <Link
              to="/blogs"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-sm text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-all"
            >
              Discover Articles
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {savedBlogs.map((savedItem) => (
              <div
                key={savedItem._id}
                className="bg-slate-800/60 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 lg:p-8 shadow-lg hover:bg-slate-800/80 transition-all group"
              >
                <Link to={`/blogs/${savedItem._id}`} className="block">
                  <h2 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors mb-4 line-clamp-2">
                    {savedItem.title}
                  </h2>
                  <p className="text-slate-300 leading-relaxed line-clamp-3">
                    {savedItem.body}
                  </p>
                </Link>
                <div className="mt-6 flex justify-between items-center border-t border-slate-700/50 pt-4">
                  <span className="text-xs text-indigo-400 font-medium">By {savedItem.createdBy}</span>
                  <Link
                    to={`/blogs/${savedItem._id}`}
                    className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
                  >
                    Read full article &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Saved;

// IoMdArrowDropdown
