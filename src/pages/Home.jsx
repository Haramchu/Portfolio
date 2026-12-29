import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Seo from "../components/Seo";
import profilePic from "../assets/clement.jpg";
import amsesmanWebImg from "../assets/amsesman-web.jpg";
import pjmWebImg from "../assets/pjm-web.jpg";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaInstagram,
  FaWhatsapp,
  FaDiscord,
  FaArrowRight,
  FaExternalLinkAlt,
  FaBriefcase,
  FaTrophy,
  FaChalkboardTeacher,
  FaCode,
} from "react-icons/fa";
import { SiLine } from "react-icons/si";

const socials = [
  { href: "https://github.com/haramchu", icon: FaGithub, label: "GitHub" },
  { href: "https://linkedin.com/in/clement-samuel-marly-370aab256", icon: FaLinkedin, label: "LinkedIn" },
  { href: "mailto:clementsamuelm@gmail.com", icon: FaEnvelope, label: "Email" },
  { href: "https://www.instagram.com/clementsm_chu/", icon: FaInstagram, label: "Instagram" },
  { href: "https://wa.me/6287808083396", icon: FaWhatsapp, label: "WhatsApp" },
  { href: "https://discord.com/users/haramchu", icon: FaDiscord, label: "Discord" },
  { href: "https://line.me/ti/p/mechxlol", icon: SiLine, label: "LINE" },
];

const highlights = [
  {
    icon: FaBriefcase,
    color: "text-blue-600 bg-blue-50",
    title: "Verint",
    subtitle: "Technical Consultant",
  },
  {
    icon: FaTrophy,
    color: "text-amber-600 bg-amber-50",
    title: "2nd Place",
    subtitle: "QA Autothon Nov '25",
  },
  {
    icon: FaChalkboardTeacher,
    color: "text-emerald-600 bg-emerald-50",
    title: "5x Teaching Assistant",
    subtitle: "University of Indonesia",
  },
  {
    icon: FaCode,
    color: "text-indigo-600 bg-indigo-50",
    title: "Full-Stack & DevOps",
    subtitle: "React · Java · Helm · CI/CD",
  },
];

const featuredSites = [
  {
    title: "PT. Amerta Sukses Manunggal",
    domain: "amsesman.com",
    url: "https://amsesman.com",
    image: amsesmanWebImg,
    description: "Multilingual (EN / ID / 中文) corporate website & commercial/OTR tire catalog.",
  },
  {
    title: "PT Perkasa Jati Mekanika",
    domain: "pjm-id.com",
    url: "https://pjm-id.com",
    image: pjmWebImg,
    description: "Industrial engineering, construction & chemical solutions web platform.",
  },
];

export default function Home() {
  return (
    <div className="space-y-16 py-6 sm:py-10">
      <Seo
        title="Clement Samuel Marly — Technical Consultant & Full-Stack Software Engineer"
        description="Portfolio of Clement Samuel Marly — Technical Consultant at Verint, University of Indonesia Computer Science graduate, and Full-Stack Software Engineer based in Jakarta, Indonesia."
        path="/"
      />
      {/* Hero Section */}
      <section className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-14">
        {/* Left: Intro & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex-1 space-y-6 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-sm text-xs font-semibold text-slate-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Technical Consultant @ Verint · Jakarta, Indonesia</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 bg-clip-text text-transparent">
                Clement Samuel
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              University of Indonesia Computer Science graduate building microservices-based enterprise applications with React.js, Java, and automated CI/CD pipelines—plus modern web experiences for businesses.
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow-md shadow-blue-600/20 hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transition"
            >
              <span>Explore Projects</span>
              <FaArrowRight className="text-xs" />
            </Link>
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-semibold shadow-sm hover:bg-slate-50 hover:border-slate-300 transition"
            >
              <span>View Experience</span>
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
            {socials.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                title={label}
                className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-slate-600 flex items-center justify-center text-lg shadow-sm hover:text-blue-600 hover:border-blue-200 hover:-translate-y-0.5 transition"
              >
                <Icon />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right: Framed Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          className="relative flex-shrink-0"
        >
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500/25 via-indigo-500/20 to-sky-400/25 blur-2xl" />
          <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-sky-400 shadow-xl">
            <img
              src={profilePic}
              alt="Clement Samuel Marly"
              className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full object-cover border-4 border-white"
            />
          </div>
          <div className="hidden sm:flex items-center gap-1.5 absolute top-3 -left-6 px-3 py-1 rounded-full bg-white/95 backdrop-blur border border-slate-200 shadow-md text-[11px] font-semibold text-slate-700">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>React · Java · Helm</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 absolute bottom-10 -right-5 px-3 py-1 rounded-full bg-white/95 backdrop-blur border border-slate-200 shadow-md text-[11px] font-semibold text-amber-700">
            <FaTrophy className="text-amber-500 text-[10px]" />
            <span>QA Autothon #2</span>
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-white/95 backdrop-blur border border-slate-200 shadow-md text-xs font-semibold text-slate-700">
            UI CS &apos;26 · Full-Stack &amp; QA
          </div>
        </motion.div>
      </section>

      {/* Highlights Strip */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {highlights.map(({ icon: Icon, color, title, subtitle }) => (
          <div
            key={title}
            className="bg-white/90 backdrop-blur border border-slate-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition flex items-center gap-3.5"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
              <Icon className="text-base" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">{title}</p>
              <p className="text-xs text-slate-500 truncate">{subtitle}</p>
            </div>
          </div>
        ))}
      </motion.section>

      {/* Featured Client Work */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-5"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Live Websites</h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Recent production websites built for Indonesian industrial &amp; commercial clients.
            </p>
          </div>
          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition shrink-0"
          >
            <span>All projects</span>
            <FaArrowRight className="text-xs" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredSites.map((site) => (
            <a
              key={site.domain}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Browser Chrome */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-100/80 border-b border-slate-200/70">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-medium text-slate-500 bg-white px-2.5 py-0.5 rounded-md border border-slate-200/70">
                  {site.domain}
                </span>
                <FaExternalLinkAlt className="text-xs text-slate-400 group-hover:text-blue-600 transition" />
              </div>

              <div className="overflow-hidden bg-slate-900/5">
                <img
                  src={site.image}
                  alt={site.title}
                  className="w-full h-52 object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              <div className="p-5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition">
                    {site.title}
                  </h3>
                  <span className="text-xs font-semibold text-blue-600">Visit ↗</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{site.description}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="sm:hidden text-center pt-1">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            <span>See all projects</span>
            <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
