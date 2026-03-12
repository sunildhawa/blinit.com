"use client";

import { FiMenu } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";

export default function AdminHeader() {
  return (
    <header className="w-full h-16 bg-white shadow flex items-center justify-between px-6">
      
      {/* Left Side */}
      <div className="flex items-center gap-4">
        <FiMenu className="text-2xl cursor-pointer text-gray-700" />
        <h1 className="text-xl font-semibold text-gray-800">
          Dashboard
        </h1>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <span className="text-gray-600 font-medium">Admin</span>
        <FaUserCircle className="text-3xl text-gray-700 cursor-pointer" />
      </div>

    </header>
  );
}
