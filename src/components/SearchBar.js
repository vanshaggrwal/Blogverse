import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { HiSearch } from "react-icons/hi";
import { MdClear } from "react-icons/md";
import { API_BASE } from "../config";

function SearchBar() {
  const navigate = useNavigate();
  const [wordEntered, setWordEntered] = useState("");
  const [data, setData] = useState([]);
  const [search, setSearch] = useState(false);

  async function getData() {
    try {
      const res = await fetch(`${API_BASE}/getdata?fields=title,_id&limit=200`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (res.ok) {
        const { myBlogs } = await res.json();
        setData(myBlogs);
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  // Memoized client-side filter; we keep input change cheap and throttle the work below.
  const filtered = useMemo(() => {
    if (!wordEntered) return [];
    const lower = wordEntered.toLowerCase();
    return data.filter((value) => value.title.toLowerCase().includes(lower)).slice(0, 15);
  }, [wordEntered, data]);

  const handleFilter = (event) => {
    setWordEntered(event.target.value);
  };

  const clearInput = () => {
    setWordEntered("");
    setSearch(!search);
  };

  function handleOnClick(id) {
    navigate(`/blogs/${id}`);
    setSearch(false);
    setWordEntered("");
  }

  const handleSearch = () => {
    setSearch(!search);
  };

  return (
    <div className="relative flex items-center">
      <button
        onClick={handleSearch}
        className="p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-slate-800"
      >
        <HiSearch size={22} className="cursor-pointer" />
      </button>

      {search && (
        <div className="absolute right-0 top-12 w-80 bg-slate-800/95 backdrop-blur-md border border-slate-700 rounded-2xl shadow-2xl p-4 z-50">
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Search impressive articles..."
              value={wordEntered}
              onChange={handleFilter}
              autoFocus
              className="w-full bg-slate-900/50 border border-slate-600 rounded-xl pl-4 pr-10 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
            />
            <div className="absolute right-3 text-slate-400">
              {wordEntered.length > 0 ? (
                <MdClear onClick={clearInput} size={20} className="cursor-pointer hover:text-white transition-colors" />
              ) : (
                <HiSearch size={20} className="opacity-50" />
              )}
            </div>
          </div>

          {filtered.length > 0 && (
            <div className="mt-4 flex flex-col gap-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              {filtered.map((value) => (
                <button
                  key={value._id}
                  onClick={() => handleOnClick(value._id)}
                  className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-700/50 transition-colors border border-transparent hover:border-slate-600 group flex items-center gap-3"
                >
                  <HiSearch className="text-slate-500 group-hover:text-indigo-400 flex-shrink-0" />
                  <span className="text-sm font-medium text-slate-300 group-hover:text-white truncate">
                    {value.title}
                  </span>
                </button>
              ))}
            </div>
          )}

          {wordEntered.length > 0 && filtered.length === 0 && (
            <div className="mt-4 text-center py-4 text-sm text-slate-500">
              No articles found matching "{wordEntered}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}
export default SearchBar;
