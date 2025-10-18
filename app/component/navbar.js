"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md">
      {/* Header / Logo */}
      <div className="flex items-center justify-around px-4 py-3 md:py-4">
        <h1 className="text-2xl md:text-4xl font-bold italic text-red-600 text-center w-full md:w-auto">
          The Honest Stories Teller
        </h1>

        {/* Hamburger icon for mobile */}
        <button
          className="md:hidden absolute right-4 top-4 text-red-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Navigation Links */}
      <div
        className={`${
          isOpen ? "flex flex-col items-center gap-4 py-4 border-t-2" : "hidden"
        } md:flex md:flex-row md:justify-center md:gap-6 md:border-2 md:py-3 font-semibold text-sm transition-all duration-300`}
      >
        <p>NEWS</p>
        <p>LAW</p>
        <p>SPORT</p>
        <p>EDUCATION</p>
        <p>HEALTH</p>
        <p>WORLD</p>
        <p>BUSINESS</p>
      </div>
    </nav>
  );
};

export default Navbar;
