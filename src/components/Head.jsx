import { useState } from "react";
import { Link } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Head() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { path: "/generate-image", label: "Image" },
    { path: "/lifestyle-shot", label: "Shot" },
    { path: "/generative-fill", label: "Fill" },
    { path: "/erase-element", label: "Erase " },
  ];

  return (
    <header className="bg-slate-100 shadow-md relative z-20">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center h-16">
        {/* Left: Logo + Title */}
        <div className="flex items-center space-x-3">
          <img src="/2.webp" alt="logo" className="h-10 w-auto" />
          <span className="text-xl font-semibold text-emerald-700">
            Image Studio
          </span>
        </div>

        {/* Right: Desktop nav + hamburger */}
        <div className="flex items-center">
          {/* Desktop links */}
          <nav className="hidden md:flex space-x-4 text-slate-800 font-medium">
            {navLinks.map((link, index) => (
              <span key={link.path} className="flex items-center space-x-2">
                <Link
                  to={link.path}
                  className="hover:text-emerald-600 transition"
                >
                  {link.label}
                </Link>
                {index < navLinks.length - 1 && (
                  <span className="text-slate-400">|</span>
                )}
              </span>
            ))}
          </nav>

          {/* Mobile menu toggle */}
          <div className="md:hidden ml-4">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-emerald-700 focus:outline-none"
            >
              {menuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown - floating panel */}
      {menuOpen && (
        <div className="md:hidden absolute top-16 right-4 mt-1 w-[200px] max-h-[250px] bg-white border border-slate-200 rounded-lg shadow-xl px-4 py-2 transition-all duration-300">
          {navLinks.map((link, index) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block text-slate-800 hover:text-emerald-600 font-medium transition py-2 ${
                index < navLinks.length - 1 ? "border-b border-slate-200" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
