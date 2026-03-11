import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "../config";

function Write() {
  const navigate = useNavigate();
  const [value, setValue] = useState({
    title: "",
    body: "",
    firstname: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchFirstName = async () => {
      try {
        const token = JSON.parse(localStorage.getItem("token2"));
        const res1 = await fetch(API_BASE, {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "x-access-token": token,
          },
        });
        if (!res1.ok) throw new Error("Failed to fetch first name");
        const { firstName } = await res1.json();
        setValue(prevValue => ({ ...prevValue, firstname: firstName }));
      } catch (error) {
        setError("Failed to fetch user details");
        console.error(error);
      }
    };
    fetchFirstName();
  }, []);

  async function handleBlog(e) {
    e.preventDefault();
    if (!value.title || !value.body) {
      setError("Title and content are required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const token = JSON.parse(localStorage.getItem("token2"));
      const res = await fetch(`${API_BASE}/blog`, {
        method: "POST",
        body: JSON.stringify(value),
        headers: {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
      });
      if (!res.ok) throw new Error("Failed to post blog");
      setValue({
        title: "",
        body: "",
        firstname: "",
      });
      navigate("/");
    } catch (error) {
      setError("Failed to post blog");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-indigo-500/30">
      <Navbar />
      <div className="max-w-4xl mx-auto mt-12 px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 rounded-3xl p-6 lg:p-10 shadow-2xl">
          <h1 className="text-3xl font-extrabold text-white mb-8">Write a New Article</h1>

          <form onSubmit={handleBlog} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-2">Title</label>
              <input
                id="title"
                value={value.title}
                type="text"
                placeholder="Enter an engaging title..."
                onChange={(e) => setValue({ ...value, title: e.target.value })}
                className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-lg"
              />
            </div>

            <div>
              <label htmlFor="content" className="block text-sm font-medium text-slate-300 mb-2">Content</label>
              <textarea
                id="content"
                value={value.body}
                placeholder="Write your amazing story here..."
                onChange={(e) => setValue({ ...value, body: e.target.value })}
                rows="12"
                className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-base leading-relaxed resize-y"
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 active:scale-95 flex items-center justify-center min-w-[120px]"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : (
                  "Publish"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Write;
