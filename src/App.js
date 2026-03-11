import "./App.css";
import { useEffect, useCallback, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home ";
import Blogs from "./components/Blogs";
import Write from "./components/Write";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Blog from "./components/Blog";
import Saved from "./components/Saved";
import YourArticles from "./components/YourArticles";
import { API_BASE } from "./config";

function App() {
  const [userName, setUserName] = useState();
  const getUser = useCallback(async (token) => {
    // Skip network call if we don't have a token yet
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
        // localStorage.setItem("firstName", firstName);
      }
    } catch (err) {
      // Avoid crashing the app when the API is unreachable
      console.error("Failed to fetch user:", err);
    }
  }, []);
  
  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token2")); // set your token here
    getUser(token);
  }, [getUser]);


  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/write" element={<Write />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/blogs/:id" element={<Blog />} />
        <Route path={`/${userName}/savedArticles`} element={<Saved />} />
        <Route path='/yourarticles' element={<YourArticles />} />
      </Routes>
    </>
  );
}

export default App;
