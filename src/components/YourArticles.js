import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { AiFillDelete } from 'react-icons/ai';
import Navbar from "./Navbar";
import { API_BASE } from "../config";

function YourArticles() {
  const [yourArticles, setYourArticles] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
   const [editingId, setEditingId] = useState(null);
   const [editForm, setEditForm] = useState({ title: "", body: "" });

  const getData = useCallback(async () => {
    const token = JSON.parse(localStorage.getItem("token2"));
    try {
      const res = await fetch(`${API_BASE}/yourblogs`, {
        headers: {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
      });
      if (res.ok) {
        const { articles } = await res.json();
        setYourArticles(articles);
      } else {
        console.error("Failed to load articles");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const fetchFirstName = async () => {
      const token = JSON.parse(localStorage.getItem("token2"));
      try {
        const res1 = await fetch("http://localhost:8999", {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "x-access-token": token,
          },
        });
        if (res1.ok) {
          const { firstName } = await res1.json();
          setName(firstName);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchFirstName();
  }, []);

  useEffect(() => {
    getData();
  }, [getData]);

  const deleteBlog = async (e, id) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:8999/deletearticles/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        }
      });
      const { message } = await res.json();
      alert(message);
      getData();
    } catch (error) {
      console.error("Failed to delete blog:", error);
    }
  }

  const startEdit = (article) => {
    setEditingId(article._id);
    setEditForm({ title: article.title, body: article.body });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ title: "", body: "" });
  };

  const saveEdit = async (e, id) => {
    e.preventDefault();
    const token = JSON.parse(localStorage.getItem("token2"));
    try {
      const res = await fetch(`${API_BASE}/blog/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        body: JSON.stringify(editForm),
      });
      if (!res.ok) throw new Error("Failed to update");
      const updated = await res.json();
      setYourArticles(prev => prev.map(a => a._id === id ? updated : a));
      cancelEdit();
    } catch (error) {
      console.error("Failed to update blog:", error);
      alert("Could not save changes. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-indigo-500/30">
      <Navbar />
      <div className="max-w-4xl mx-auto mt-12 px-4 sm:px-6 lg:px-8 pb-20">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400 mb-8">
          Your Articles
        </h1>

        {loading && name === "" ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          </div>
        ) : yourArticles.length === 0 ? (
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-12 text-center shadow-lg mt-10">
            <h2 className="text-2xl font-bold text-slate-300 mb-4">You haven't written anything yet</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
              Share your thoughts, experiences, and expertise with the community.
            </p>
            <Link
              to="/write"
              className="inline-flex items-center px-8 py-3 border border-transparent text-base font-semibold rounded-xl shadow-lg hover:shadow-indigo-500/25 text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-all active:scale-95"
            >
              Start Writing
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {yourArticles.map((savedItem) => (
              <div
                key={savedItem._id}
                className="bg-slate-800/60 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 lg:p-8 shadow-lg transition-all group relative overflow-hidden"
              >
                {editingId === savedItem._id ? (
                  <form className="space-y-4" onSubmit={(e) => saveEdit(e, savedItem._id)}>
                    <div className="flex items-start justify-between gap-4 border-b border-slate-700/50 pb-4 mb-4">
                      <input
                        className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-3 py-2 text-white font-semibold"
                        value={editForm.title}
                        onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                        required
                      />
                      <button
                        type="button"
                        onClick={(e) => deleteBlog(e, savedItem._id)}
                        className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors flex-shrink-0"
                        title="Delete Article"
                      >
                        <AiFillDelete size={22} />
                      </button>
                    </div>
                    <textarea
                      className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-3 py-3 text-slate-200 min-h-[180px]"
                      value={editForm.body}
                      onChange={(e) => setEditForm(prev => ({ ...prev, body: e.target.value }))}
                      required
                    />
                    <div className="flex gap-3 justify-end pt-2">
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="px-4 py-2 rounded-xl border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
                      >
                        Save
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-4 border-b border-slate-700/50 pb-4 mb-4">
                      <h2 className="text-2xl font-bold text-white leading-tight">
                        {savedItem.title}
                      </h2>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEdit(savedItem)}
                          className="px-3 py-1.5 text-sm bg-slate-700/80 text-slate-200 rounded-lg hover:bg-slate-700 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={(e) => deleteBlog(e, savedItem._id)}
                          className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors flex-shrink-0"
                          title="Delete Article"
                        >
                          <AiFillDelete size={22} />
                        </button>
                      </div>
                    </div>
                    <div className="prose prose-invert prose-slate max-w-none line-clamp-4 text-slate-300">
                      {savedItem.body}
                    </div>
                    <div className="mt-6 pt-4 text-sm text-indigo-400 font-medium">
                      <Link to={`/blogs/${savedItem._id}`} className="hover:text-indigo-300 transition-colors">
                        View Published Article &rarr;
                      </Link>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default YourArticles;
