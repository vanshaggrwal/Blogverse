import React from "react";
import img from "../images/img.jpg";

const UserImage = ({ userName }) => {
  if (!userName) {
    return (
      <img
        src={img}
        alt="Default avatar"
        className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/50 shadow-md"
      />
    );
  }

  const firstInitial = userName.charAt(0).toUpperCase();

  return (
    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 border border-slate-600 ring-2 ring-indigo-500/30 object-cover shadow-lg hover:ring-indigo-400 transition-all cursor-pointer">
      <span className="text-slate-200 font-bold text-sm select-none">
        {firstInitial}
      </span>
    </div>
  );
};

export default UserImage;
