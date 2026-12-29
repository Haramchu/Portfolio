import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import DownloadModal from "./DownloadModal";

const navLinks = [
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
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="text-xl font-bold text-gray-900 hover:text-blue-600 transition"
          >
            Clement Samuel
          </Link>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center space-x-6 text-sm font-medium text-gray-600">
            {navLinks.map(({ to, label }) => {
              const active = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`transition ${
                    active ? "text-blue-600 font-semibold" : "hover:text-blue-600"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-600 text-white px-3.5 py-1.5 rounded-lg hover:bg-blue-700 transition shadow-sm"
            >
              Resume
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="sm:hidden p-2 text-gray-700 hover:text-blue-600 transition"
          >
            {mobileOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="sm:hidden border-t bg-white px-6 py-4 space-y-3 text-sm font-medium text-gray-700">
            {navLinks.map(({ to, label }) => {
              const active = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-1 transition ${
                    active ? "text-blue-600 font-semibold" : "hover:text-blue-600"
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
              className="w-full bg-blue-600 text-white px-3.5 py-2 rounded-lg hover:bg-blue-700 transition text-center"
            >
              Download Resume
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
