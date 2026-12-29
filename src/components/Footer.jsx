import { Link } from "react-router-dom";
import profilePic from "../assets/clement.jpg";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaWhatsapp,
  FaDiscord,
} from "react-icons/fa";
import { SiLine } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="relative z-20 bg-white/85 backdrop-blur-md border-t border-slate-200/80 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm text-slate-600">
        {/* Column 1: Profile */}
        <div className="lg:col-span-2 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <img
              src={profilePic}
              alt="Clement Samuel"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-600/20 shadow-sm"
            />
            <h2 className="text-base font-bold text-slate-900">Clement Samuel Marly</h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            Technical Consultant at Verint &amp; University of Indonesia Computer Science graduate. Building full-stack enterprise systems and modern web experiences.
          </p>
          <p className="pt-2 text-xs text-slate-400">
            © 2026 Clement Samuel Marly. All rights reserved.
          </p>
        </div>

        {/* Column 2: Explore */}
        <div>
          <h3 className="font-semibold mb-3 text-slate-900">Navigation</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-blue-600 transition">About</Link>
            </li>
            <li>
              <Link to="/projects" className="hover:text-blue-600 transition">Projects</Link>
            </li>
            <li>
              <Link to="/experience" className="hover:text-blue-600 transition">Experience</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Connect */}
        <div>
          <h3 className="font-semibold mb-3 text-slate-900">Connect</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2.5">
              <FaEnvelope className="text-blue-600 shrink-0" />
              <a href="mailto:clementsamuelm@gmail.com" className="hover:text-blue-600 transition">
                Email
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FaLinkedin className="text-blue-600 shrink-0" />
              <a href="https://linkedin.com/in/clement-samuel-marly-370aab256" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition">
                LinkedIn
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FaGithub className="text-slate-800 shrink-0" />
              <a href="https://github.com/haramchu" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition">
                GitHub
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FaWhatsapp className="text-emerald-600 shrink-0" />
              <a href="https://wa.me/6287808083396" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition">
                WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-3 pt-1 text-base text-slate-500">
              <a href="https://instagram.com/clementsm_chu" target="_blank" rel="noreferrer" title="Instagram" className="hover:text-pink-600 transition">
                <FaInstagram />
              </a>
              <a href="https://discord.com/users/haramchu" target="_blank" rel="noreferrer" title="Discord" className="hover:text-indigo-600 transition">
                <FaDiscord />
              </a>
              <a href="https://line.me/ti/p/mechxlol" target="_blank" rel="noreferrer" title="LINE" className="hover:text-emerald-600 transition">
                <SiLine />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
