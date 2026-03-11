import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./Navbar";
import { FaHeart, FaRegHeart, FaRegComment, FaRegBookmark, FaShareAlt, FaBookmark } from "react-icons/fa";
import { AiFillDelete } from 'react-icons/ai';
import { v4 as uuidv4 } from "uuid";
import UserImage from "./UserImage";
import { API_BASE } from "../config";

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [commentInputs, setCommentInputs] = useState({}); // Store individual comment inputs by blog ID
  const [openComments, setOpenComments] = useState({});
  const [errorMsg, setErrorMsg] = useState("");
  const [currentUser, setCurrentUser] = useState({ id: null, firstName: null });

  const BASE_URL = API_BASE;

  const getData = useCallback(async () => {
    try {
      const res = await fetch(`${BASE_URL}/getdata?limit=50`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (res.ok) {
        const { myBlogs } = await res.json();
        setBlogs(
          myBlogs.map((b) => ({
            ...b,
            like: currentUser.id ? (b.likedBy || []).includes(currentUser.id) : b.like,
            save: currentUser.id ? (b.savedBy || []).includes(currentUser.id) : b.save,
          }))
        );
        setErrorMsg("");
      } else {
        setErrorMsg("Could not load blogs. Please try again.");
      }
    } catch (error) {
      console.error("Failed to fetch blogs:", error);
      setErrorMsg("Server unreachable. Start the API and retry.");
    }
  }, [currentUser.id, BASE_URL]);

  useEffect(() => {
    // fetch current user info once to know their id for likes/saves
    const token = JSON.parse(localStorage.getItem("token2"));
    if (token) {
      fetch(BASE_URL, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "x-access-token": token,
        },
      })
        .then((res) => res.ok ? res.json() : null)
        .then((data) => {
          if (data && data.firstName) {
            setCurrentUser({ id: data.id, firstName: data.firstName });
          }
        })
        .catch(() => {});
    }
  }, [BASE_URL]);

  useEffect(() => {
    getData();
  }, [getData, currentUser.id, BASE_URL]);

  const handleClick = (id) => {
    const url = window.location.origin + "/blogs/" + id;
    navigator.clipboard
      .writeText(url)
      .then(() => alert("URL copied to clipboard"))
      .catch((err) => {
        console.error("Failed to copy URL: ", err);
        alert("Please try copying again");
      });
  };

  const handleLike = async (e, id) => {
    e.preventDefault();
    // optimistic update
    setBlogs(prev => prev.map(b => b._id === id ? { ...b, like: !b.like } : b));
    try {
      const res = await fetch(`${BASE_URL}/postlike`, {
        method: "POST",
        body: JSON.stringify({ _id: id }),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "x-access-token": JSON.parse(localStorage.getItem("token2")),
        },
      });
      if (!res.ok) throw new Error("like failed");
      const updated = await res.json();
      setBlogs(prev => prev.map(b => b._id === id ? {
        ...b,
        ...updated,
        like: (updated.likedBy || []).includes(currentUser.id)
      } : b));
    } catch (e) {
      console.error(e);
      // rollback
      setBlogs(prev => prev.map(b => b._id === id ? { ...b, like: !b.like } : b));
      setErrorMsg("Could not update like. Check the server.");
    }
  };

  const handleSave = async (e, id) => {
    e.preventDefault();
    setBlogs(prev => prev.map(b => b._id === id ? { ...b, save: !b.save } : b));
    try {
      const res = await fetch(`${BASE_URL}/postsave`, {
        method: "POST",
        body: JSON.stringify({ _id: id }),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "x-access-token": JSON.parse(localStorage.getItem("token2")),
        },
      });
      if (!res.ok) throw new Error("save failed");
      const updated = await res.json();
      setBlogs(prev => prev.map(b => b._id === id ? {
        ...b,
        ...updated,
        save: (updated.savedBy || []).includes(currentUser.id)
      } : b));
    } catch (e) {
      console.error(e);
      setBlogs(prev => prev.map(b => b._id === id ? { ...b, save: !b.save } : b));
      setErrorMsg("Could not save article. Check the server.");
    }
  };

  const toggleCommentSection = (idx) => {
    setOpenComments(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const publishComment = async (e, id) => {
    e.preventDefault();
    const token = JSON.parse(localStorage.getItem("token2"));
    const currentComment = commentInputs[id];

    if (!currentComment || currentComment.trim() === "") {
      alert("Please enter a comment before publishing.");
      return;
    }

    try {
      const res1 = await fetch(`${BASE_URL}`, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "x-access-token": token,
        },
      });
      if (!res1.ok) {
        alert("Please log in to comment.");
        return;
      }
      const { firstName } = await res1.json();

      const res = await fetch(`${BASE_URL}/postcomment`, {
        method: "POST",
        body: JSON.stringify({ _id: id, comment: currentComment, firstname: firstName }),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      if (res.ok) {
        setCommentInputs(prev => ({ ...prev, [id]: "" })); // clear input
        // append new comment locally to avoid refetch
        setBlogs(prev => prev.map(b => {
          if (b._id !== id) return b;
          const newComment = {
            _id: uuidv4(),
            text: currentComment,
            author: firstName,
            createdAt: new Date().toISOString()
          };
          return { ...b, comment: [...(b.comment || []), newComment] };
        }));
      }
    } catch (error) {
      console.error(error);
      setErrorMsg("Could not post comment. Check connection and login.");
    }
  };

  const deleteComment = async (e, blogId, commentId) => {
    e.preventDefault();
    try {
      const res = await fetch(`${BASE_URL}/api/blog/${blogId}/comment/${commentId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" }
      });
      const { message } = await res.json();
      alert(message);
      // remove locally to avoid full refetch
      setBlogs(prev => prev.map(b => {
        if (b._id !== blogId) return b;
        return { ...b, comment: (b.comment || []).filter(c => c._id !== commentId) };
      }));
    } catch (error) {
      console.error(error);
    }
  };

  const formatDate = (value) => {
    if (!value) return "";
    if (typeof value === "string" || value instanceof Date) return new Date(value).toLocaleDateString();
    if (value._seconds) return new Date(value._seconds * 1000).toLocaleDateString();
    if (value.seconds) return new Date(value.seconds * 1000).toLocaleDateString();
    return "";
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-indigo-500/30 pb-20">
      <Navbar />

      {errorMsg && (
        <div className="max-w-4xl mx-auto mt-4 px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 text-red-200 px-4 py-3 text-sm">
            {errorMsg}
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto mt-12 px-4 sm:px-6 lg:px-8 space-y-12">
        {blogs.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          </div>
        ) : (
          blogs.map((item) => (
            <main key={item._id || uuidv4()} className="bg-slate-800/60 backdrop-blur-md border border-slate-700/50 rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all hover:bg-slate-800/80">

              {/* Header: User Image & Title */}
              <div className="flex items-center space-x-4 mb-6">
                <UserImage userName={item.createdBy} />
                <div className="flex flex-col">
                  <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                    {item.title}
                  </h2>
                  <span className="text-xs text-indigo-400 font-medium">By {item.createdBy}</span>
                </div>
              </div>

              {/* Body */}
              <p className="text-slate-300 leading-relaxed whitespace-pre-wrap mb-8 text-lg">
                {item.body}
              </p>

              {/* Action Bar */}
              <section className="flex items-center justify-between border-t border-slate-700/50 pt-5 mt-4">
                <div className="flex items-center space-x-6 text-slate-400">
                  <button onClick={(e) => handleLike(e, item._id)} className="group flex items-center space-x-2 hover:text-pink-500 transition-colors">
                    {item.like ? <FaHeart className="w-6 h-6 text-pink-500" /> : <FaRegHeart className="w-6 h-6 group-hover:scale-110 transition-transform" />}
                  </button>
                  <button onClick={() => toggleCommentSection(item._id)} className="group flex items-center space-x-2 hover:text-indigo-400 transition-colors">
                    <FaRegComment className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  </button>
                </div>

                <div className="flex items-center space-x-6 text-slate-400">
                  <span className="text-xs px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/60">
                    Views {item.viewCount ?? 0}
                  </span>
                  <button onClick={(e) => handleSave(e, item._id)} className="group flex items-center space-x-2 hover:text-yellow-400 transition-colors">
                    {item.save ? <FaBookmark className="w-5 h-5 text-yellow-500" /> : <FaRegBookmark className="w-5 h-5 group-hover:scale-110 transition-transform" />}
                  </button>
                  <button onClick={() => handleClick(item._id)} className="group flex items-center space-x-2 hover:text-teal-400 transition-colors">
                    <FaShareAlt className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </section>

              {/* Comment Input Section */}
              {openComments[item._id] && (
                <div className="mt-6 bg-slate-900/50 rounded-2xl p-4 border border-slate-700/50 relative transform origin-top transition-all animate-in fade-in slide-in-from-top-4">
                  <button onClick={() => toggleCommentSection(item._id)} className="absolute top-3 right-4 text-slate-500 hover:text-white transition-colors">
                    &#x2715;
                  </button>
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 sm:pt-0 pr-8 sm:pr-0">
                    <input
                      type="text"
                      className="flex-1 bg-slate-800 border border-slate-600 rounded-xl px-4 py-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                      placeholder="Write a comment..."
                      value={commentInputs[item._id] || ""}
                      onChange={(e) => setCommentInputs(prev => ({ ...prev, [item._id]: e.target.value }))}
                    />
                    <button
                      onClick={(e) => publishComment(e, item._id)}
                      className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 active:scale-95"
                    >
                      Publish
                    </button>
                  </div>
                </div>
              )}

              {/* Comments Display List */}
              {item.comment && item.comment.length > 0 && (
                <div className="mt-8 space-y-4">
                  <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-700/50 pb-2">Comments</h3>
                  <div className="space-y-4">
                    {item.comment.map((cmt) => {
                      if (!cmt || cmt.text === "") return null;
                      return (
                        <div key={cmt._id} className="group flex items-start space-x-3 bg-slate-800/40 p-3 rounded-xl hover:bg-slate-800/60 transition-colors">
                          <UserImage userName={cmt.author} />
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-1">
                              <p className="text-sm font-medium text-slate-200 truncate">{cmt.author}</p>
                              <div className="flex items-center space-x-3">
                                <span className="text-xs text-slate-500">
                                  {formatDate(cmt.createdAt)}
                                </span>
                                <button
                                  onClick={(e) => deleteComment(e, item._id, cmt._id)}
                                  className="text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all active:scale-90"
                                  title="Delete comment"
                                >
                                  <AiFillDelete size={16} />
                                </button>
                              </div>
                            </div>
                            <p className="text-sm text-slate-300 break-words">{cmt.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </main>
          ))
        )}
      </div>
    </div>
  );
}

export default Blogs;
