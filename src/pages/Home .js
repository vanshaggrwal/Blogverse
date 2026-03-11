import React, { useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import img2 from "../images/write.png";
import img from "../images/read.png";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { API_BASE } from "../config";

function Home() {
  const fetchUser = useCallback(async () => {
    const token = JSON.parse(localStorage.getItem("token2"));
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
        localStorage.setItem("firstName", firstName);
      }
    } catch (error) {
      console.error("Failed to fetch user on Home:", error);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-indigo-500/30">
      <Navbar />

      {/* Hero Section */}
      <main className="relative flex flex-col-reverse lg:flex-row items-center justify-between px-6 lg:px-20 py-20 lg:py-32 overflow-hidden">
        {/* Decorative Background Blob */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl -z-10 animate-pulse mix-blend-screen"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl -z-10 animate-pulse mix-blend-screen" style={{ animationDelay: '2s' }}></div>

        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left z-10 space-y-8 mt-12 lg:mt-0">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
            Stay <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">curious.</span>
          </h1>
          <h3 className="text-lg md:text-xl text-slate-300 max-w-xl leading-relaxed">
            Discover stories, thinking, and expertise from writers on any topic.
            Elevate your engineering journey.
          </h3>
          <Link
            to="/write"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-200 bg-indigo-600 rounded-full shadow-lg hover:bg-indigo-500 hover:shadow-indigo-500/25 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 focus:ring-offset-slate-900"
          >
            Start writing
          </Link>
        </div>

        <div className="flex-1 flex justify-center z-10 w-full max-w-lg lg:max-w-none">
          <img
            src={img2}
            alt="Write ideas"
            className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(99,102,241,0.25)] hover:scale-105 transition-transform duration-500"
            style={{ animation: 'float 6s ease-in-out infinite' }}
          />
        </div>
      </main>

      {/* Quote/Reading Section */}
      <section className="relative py-24 px-6 lg:px-20 bg-slate-800/50 border-y border-slate-700/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <img
              src={img}
              alt="Read books"
              className="w-full h-auto rounded-3xl shadow-2xl ring-1 ring-white/10"
            />
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-6 bg-slate-800/80 backdrop-blur-sm p-8 lg:p-12 rounded-3xl border border-slate-700/50 shadow-xl">
            <p className="text-2xl md:text-3xl font-light italic text-slate-200 leading-tight">
              “Never trust anyone who has not brought a book with them.”
            </p>
            <p className="text-indigo-400 font-semibold text-lg tracking-wide">
              ― Lemony Snicket, Horseradish
            </p>
            <div className="pt-4">
              <Link
                to="/blogs"
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-slate-100 transition-all duration-200 bg-transparent border-2 border-slate-600 rounded-full hover:bg-slate-700 hover:border-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-600 focus:ring-offset-slate-900"
              >
                Start Reading
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Add global float animation that was in css */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
      `}} />
    </div>
  );
}

export default Home;
