import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import img from "../images/img.jpg";
import { FaBars, FaTimes } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import UserImage from "./UserImage";
import SearchBar from "./SearchBar";
import { API_BASE } from "../config";

function Navbar() {
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();
  const [linksOpen, setLinksOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const logout = () => {
    localStorage.removeItem("token2");
    navigate("/login");
  };

  const getUser = useCallback(async (token) => {
    if (!token) return;
    try {
      const res = await fetch(API_BASE, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "x-access-token": token,
        },
      });
      if (res.ok) {
        const { firstName } = await res.json();
        setUserName(firstName);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token2"));
    getUser(token);
  }, [getUser]);

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-900/60 border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400 tracking-tight">
              Blogverse
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex flex-1 items-center justify-center space-x-8">
            <Link to="/" className="text-slate-300 hover:text-white hover:bg-slate-800/50 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200">Home</Link>
            <Link to="/blogs" className="text-slate-300 hover:text-white hover:bg-slate-800/50 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200">Blogs</Link>
            <Link to="/write" className="text-slate-300 hover:text-white hover:bg-slate-800/50 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200">Write</Link>
          </div>

          {/* Right Section (Search, Profile, Login) */}
          <div className="hidden md:flex items-center space-x-4">
            <SearchBar />

            {localStorage.getItem("token2") ? (
              <div className="relative flex items-center space-x-2">
                {userName ? <UserImage userName={userName} /> : <img src={img} alt="profile" className="w-9 h-9 rounded-full ring-2 ring-indigo-500 object-cover" />}
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="text-slate-300 hover:text-white focus:outline-none"
                >
                  <IoMdArrowDropdown size={24} />
                </button>

                {/* Dropdown Menu */}
                {showDropdown && (
                  <div className="absolute right-0 top-12 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl py-2 z-50 flex flex-col overflow-hidden transform opacity-100 scale-100 transition-all duration-200">
                    <Link to={`/${userName}/savedArticles`} className="px-4 py-2 text-sm text-slate-300 hover:bg-indigo-500/20 hover:text-white transition-colors">Saved articles</Link>
                    <Link to="/yourarticles" className="px-4 py-2 text-sm text-slate-300 hover:bg-indigo-500/20 hover:text-white transition-colors">Your articles</Link>
                    <div className="h-px bg-slate-700 my-1"></div>
                    <button onClick={logout} className="text-left px-4 py-2 text-sm text-pink-400 hover:bg-pink-500/10 transition-colors w-full">Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex space-x-3">
                <Link to="/login" className="text-slate-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Login</Link>
                <Link to="/register" className="bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg transition-transform hover:-translate-y-0.5">Register</Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setLinksOpen(!linksOpen)}
              className="text-slate-300 hover:text-white p-2 rounded-md focus:outline-none"
            >
              {linksOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {linksOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-2 pt-2 pb-5 space-y-1 shadow-2xl">
          <Link to="/" className="block text-slate-300 hover:text-white hover:bg-slate-800 px-3 py-3 rounded-md text-base font-medium">Home</Link>
          <Link to="/blogs" className="block text-slate-300 hover:text-white hover:bg-slate-800 px-3 py-3 rounded-md text-base font-medium">Blogs</Link>
          <Link to="/write" className="block text-slate-300 hover:text-white hover:bg-slate-800 px-3 py-3 rounded-md text-base font-medium">Write</Link>

          <div className="px-3 pt-4 pb-2 border-t border-slate-700 mt-2">
            {!localStorage.getItem("token2") ? (
              <div className="flex flex-col space-y-3">
                <Link to="/login" className="block text-slate-300 hover:text-white px-3 py-2 text-base font-medium text-center border border-slate-700 rounded-lg">Login</Link>
                <Link to="/register" className="block bg-indigo-500 text-white px-3 py-2 text-base font-medium text-center rounded-lg">Register</Link>
              </div>
            ) : (
              <div className="flex flex-col space-y-2">
                <div className="flex items-center space-x-3 px-3 py-2 mb-2">
                  {userName ? <UserImage userName={userName} /> : <img src={img} alt="profile" className="w-10 h-10 rounded-full object-cover" />}
                  <span className="text-white font-medium">{userName}</span>
                </div>
                <Link to={`/${userName}/savedArticles`} className="block text-slate-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Saved articles</Link>
                <Link to="/yourarticles" className="block text-slate-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Your articles</Link>
                <button onClick={logout} className="block w-full text-left text-pink-400 hover:text-pink-300 hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Logout</button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

// signInWithGoogle.then((result) => {
//   const name = result.user.displayName;
//   const email = result.user.email;
//   const profilePic = result.user.photoURL;
//   console.log(result.user.auth.emailVerified);
//   localStorage.setItem("name", name)
//   localStorage.setItem("email", email)
//   localStorage.setItem("ProfilePic", profilePic)
// }).catch((err) => {
//   console.log(err);
// })
