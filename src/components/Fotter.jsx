// Footer.jsx
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-100 border-t border-slate-200 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-slate-600">
        {/* Left side: logo or name */}
        <div className="flex items-center space-x-2">
          <img src="/2.webp" alt="logo" className="h-6 w-auto" />
          <span className="font-semibold text-emerald-700">Image Studio</span>
        </div>

        {/* Right side: nav or legal info */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          <Link to="/terms" className="hover:text-emerald-600 transition">
            Terms
          </Link>
          <Link to="/privacy" className="hover:text-emerald-600 transition">
            Privacy
          </Link>
          <a
            href="https://github.com/najibiziki"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-600 transition"
          >
            GitHub
          </a>
        </div>
      </div>
      {/* Bottom row: creator + copyright */}
      <div className="border-t border-slate-200 text-center py-4 px-4">
        <p>
          Created by{" "}
          <span className="text-emerald-500 font-medium">Najib Iziki</span>{" "}
          &nbsp;|&nbsp; &copy; {new Date().getFullYear()} Image Studio. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
