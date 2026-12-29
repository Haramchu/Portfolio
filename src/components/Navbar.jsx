import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaFileDownload } from "react-icons/fa";
import profilePic from "../assets/clement.jpg";
import DownloadModal from "./DownloadModal";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
];

export default function Navbar() {
  const [showModal, setShowModal] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleDownload = () => {
    setShowModal(false);
    const link = document.createElement("a");
    link.href = "/Resume.pdf";
    link.download = "CLEMENT_SAMUEL_MARLY_RESUME.pdf";
    link.click();
  };

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 group"
          >
            <img
              src={profilePic}
              alt="Clement Samuel"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-blue-600/20 shadow-sm group-hover:ring-blue-600/50 transition"
            />
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition">
                Clement Samuel
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-slate-500">
                Technical Consultant
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-1.5 text-sm font-medium">
            {navLinks.map(({ to, label }) => {
              const active = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`px-3.5 py-1.5 rounded-lg transition ${
                    active
                      ? "bg-blue-50 text-blue-700 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <button
              onClick={() => setShowModal(true)}
              className="ml-2 inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1.5 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition shadow-sm hover:shadow"
            >
              <FaFileDownload className="text-xs" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="sm:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-blue-600 transition"
          >
            {mobileOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="sm:hidden border-t border-slate-200/70 bg-white/95 backdrop-blur-md px-4 py-4 space-y-2 text-sm font-medium text-slate-700">
            {navLinks.map(({ to, label }) => {
              const active = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2 rounded-lg transition ${
                    active
                      ? "bg-blue-50 text-blue-700 font-semibold"
                      : "hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <button
              onClick={() => {
                setMobileOpen(false);
                setShowModal(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3.5 py-2.5 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition shadow-sm"
            >
              <FaFileDownload className="text-xs" />
              <span>Download Resume</span>
            </button>
          </div>
        )}
      </nav>

      {showModal && (
        <DownloadModal
          onConfirm={handleDownload}
          onCancel={() => setShowModal(false)}
        />
      )}
    </>
  );
}
