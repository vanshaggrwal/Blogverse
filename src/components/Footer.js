import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const userName = localStorage.getItem("firstName");
  const savedPath = userName ? `/${userName}/savedArticles` : "/login";

  return (
    <footer className="relative bg-slate-900 text-slate-200 border-t border-slate-800/80">
      {/* subtle gradient line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-indigo-500/60 via-pink-400/60 to-indigo-500/60" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 grid gap-10 md:grid-cols-3">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/60 ring-1 ring-white/10">
            <span className="text-lg font-semibold text-white">Blogverse</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Read, write, and share ideas with engineers everywhere. Crafted with curiosity.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:col-span-2">
          <div className="space-y-3">
            <h3 className="text-sm uppercase tracking-[0.2em] text-slate-400">Explore</h3>
            <nav className="flex flex-col gap-2 text-sm font-medium">
              <Link className="hover:text-indigo-300 transition-colors" to="/blogs">Blogs</Link>
              <Link className="hover:text-indigo-300 transition-colors" to="/write">Write</Link>
              <Link className="hover:text-indigo-300 transition-colors" to={savedPath}>Saved Articles</Link>
            </nav>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm uppercase tracking-[0.2em] text-slate-400">Account</h3>
            <nav className="flex flex-col gap-2 text-sm font-medium">
              <Link className="hover:text-indigo-300 transition-colors" to="/login">Login</Link>
              <Link className="hover:text-indigo-300 transition-colors" to="/register">Register</Link>
            </nav>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Blogverse. All rights reserved.</span>
          <span className="text-slate-500/70">Made for curious minds.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
