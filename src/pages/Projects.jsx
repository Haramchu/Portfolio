import { useState } from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaTiktok, FaExternalLinkAlt } from "react-icons/fa";
import { BiLinkExternal } from "react-icons/bi";
import Seo from "../components/Seo";

import amertaImg from "../assets/amerta-dashboard.jpg";
import amsesmanWebImg from "../assets/amsesman-web.jpg";
import pjmWebImg from "../assets/pjm-web.jpg";
import jersey1Img from "../assets/jersey-1.png";
import jersey2Img from "../assets/jersey-2.png";
import jersey3Img from "../assets/jersey-3.png";
import careerDayImg from "../assets/Career-day.png";
import apapmedikaImg from "../assets/Apapmedika.png";
import ravenreadsImg from "../assets/ravenreads.png";
import gameshopImg from "../assets/gameshop.png";

const CATEGORIES = ["All", "Client & Live", "Enterprise & Work", "Academic & Community"];

const PROJECTS = [
  {
    id: "amsesman-web",
    title: "PT. Amerta Sukses Manunggal (AMSESMAN)",
    subtitle: "Corporate Website & Tire Catalog",
    category: "Client & Live",
    status: { label: "Live Website", variant: "success" },
    liveUrl: "https://amsesman.com",
    liveLabel: "amsesman.com",
    featured: true,
    description:
      "Designed and built a modern multilingual (EN / ID / 中文) corporate website and tire catalog for PT. Amerta Sukses Manunggal, showcasing their commercial truck (LOTOUR) and heavy Off-The-Road (WEMAX OTR) tire solutions, market segments, customer portfolio, and quote request workflows.",
    tech: ["React.js", "Tailwind CSS", "Multilingual (i18n)", "Responsive UI"],
    images: [{ src: amsesmanWebImg, alt: "PT. Amerta Sukses Manunggal (AMSESMAN) website" }],
  },
  {
    id: "pjm-web",
    title: "PT Perkasa Jati Mekanika (PJM)",
    subtitle: "Industrial Engineering & Chemical Solutions Website",
    category: "Client & Live",
    status: { label: "Live Website", variant: "success" },
    liveUrl: "https://pjm-id.com",
    liveLabel: "pjm-id.com",
    featured: true,
    description:
      "Developed the corporate website for PT Perkasa Jati Mekanika, highlighting their electrical and mechanical installations, custom machinery, water treatment plants, and specialty industrial chemicals across Indonesia with product showcase pages, partner listings, and direct WhatsApp inquiry integration.",
    tech: ["React.js", "Tailwind CSS", "WhatsApp Integration", "Responsive UI"],
    images: [{ src: pjmWebImg, alt: "PT Perkasa Jati Mekanika (PJM) website" }],
  },
  {
    id: "verint-platform",
    title: "Enterprise Microservices & CI/CD Platform – Verint",
    subtitle: "Full-Stack Enterprise Systems",
    category: "Enterprise & Work",
    status: { label: "Internal enterprise project", variant: "neutral" },
    featured: false,
    description:
      "Develop and maintain microservices-based full-stack enterprise applications using React.js for frontend services and Java for backend services. Author YAML configurations for Helm charts, container deployments, and CI/CD pipelines to automate builds, updates, and multi-environment rollouts.",
    tech: ["React.js", "Java", "Helm", "YAML", "Docker", "CI/CD"],
    images: [],
  },
  {
    id: "amerta-eis",
    title: "Amerta – Enterprise Information System",
    subtitle: "Internal Operations & Analytics Dashboard",
    category: "Enterprise & Work",
    status: { label: "Internal company project", variant: "neutral" },
    featured: false,
    description:
      "Developed an internal EIS for PT Amerta Sukses Manunggal to manage inventory, employees, customers, goods, and financials. Included an analytics dashboard and CRUD modules across all entities.",
    tech: ["Spring Boot", "React.js", "PostgreSQL", "Cloud Run", "Vercel"],
    images: [{ src: amertaImg, alt: "Amerta dashboard" }],
  },
  {
    id: "jerseycorner",
    title: "JerseyCorner – Vintage Jersey Store",
    subtitle: "E-Commerce & Social Commerce Brand",
    category: "Client & Live",
    status: { label: "Active store", variant: "success" },
    featured: true,
    description:
      "Built and manage an online store specializing in vintage football jerseys from legendary players such as Ronaldo, Beckham, and Zidane. Handle product management, customer engagement, pricing, and marketing through social media and e-commerce platforms.",
    tech: ["Instagram", "TikTok", "Linktree", "E-Commerce"],
    socialLinks: [
      { href: "https://linktr.ee/jerseycornerofficial", icon: BiLinkExternal, label: "Linktree" },
      { href: "https://www.instagram.com/jerseycornerofficial/", icon: FaInstagram, label: "Instagram" },
      { href: "https://www.tiktok.com/@jerseycornerofficial", icon: FaTiktok, label: "TikTok" },
    ],
    images: [
      { src: jersey1Img, alt: "Jersey product 1" },
      { src: jersey2Img, alt: "Jersey product 2" },
      { src: jersey3Img, alt: "Jersey product 3" },
    ],
  },
  {
    id: "career-day",
    title: "Career Day Enrollment Platform – Canisius College",
    subtitle: "Event Registration & Admin Console",
    category: "Academic & Community",
    status: { label: "Deployed for school event", variant: "success" },
    featured: false,
    description:
      "Developed a web platform for Canisius College’s Career Day to manage student talk/session enrollment. Students could browse and enroll directly into talks via a React frontend with Supabase as the database. Includes an admin panel for teachers to track enrollments, view capacity, and validate rules such as preventing double booking or joining full sessions.",
    tech: ["React", "Supabase", "Tailwind CSS"],
    images: [{ src: careerDayImg, alt: "Career Day Enrollment Platform" }],
  },
  {
    id: "kmk-web",
    title: "KMK Fasilkom UI Website",
    subtitle: "Student Organization Portal",
    category: "Academic & Community",
    status: { label: "Community organization", variant: "neutral" },
    featured: false,
    description:
      "Developed and maintained the official website for KMK Fasilkom UI as 2nd-in-Charge of the Technology, Publication, Design, and Documentation (TPDD) division, supporting student community publications, study clubs, and event information.",
    tech: ["Web Development", "Maintenance", "UI/UX & Design"],
    images: [],
  },
  {
    id: "apapmedika",
    title: "ApapMedika – Hospital Information System",
    subtitle: "Microservices Web & Mobile Platform",
    category: "Academic & Community",
    status: { label: "Archived · hosting expired", variant: "warning" },
    featured: false,
    description:
      "Built a microservice-based hospital information system for managing appointments, billing, inpatient reservations, pharmacy, and insurance claims. Developed as a team project with full API documentation, front-end (web & mobile), and CI/CD integration.",
    tech: ["Spring Boot", "React", "Flutter", "PostgreSQL", "Docker"],
    images: [{ src: apapmedikaImg, alt: "ApapMedika dashboard" }],
  },
  {
    id: "ravenreads",
    title: "RavenReads",
    subtitle: "Themed Reading & Community Platform",
    category: "Academic & Community",
    status: { label: "Archived · hosting expired", variant: "warning" },
    featured: false,
    description:
      "A Harry Potter-themed reading platform allowing users to borrow books, take quizzes, and join forums. Built in a team as part of a university project.",
    tech: ["Django", "Flutter"],
    images: [{ src: ravenreadsImg, alt: "RavenReads" }],
  },
  {
    id: "gameshop",
    title: "Gameshop",
    subtitle: "E-Commerce Simulation",
    category: "Academic & Community",
    status: { label: "Archived · hosting expired", variant: "warning" },
    featured: false,
    description:
      "A simple e-commerce simulation site where users could sign up and purchase virtual games. Designed to demonstrate user auth and transaction flow.",
    tech: ["Django", "Bootstrap", "HTML"],
    images: [{ src: gameshopImg, alt: "Gameshop" }],
  },
];

function TechBadges({ items }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((tech) => (
        <span
          key={tech}
          className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-blue-50 text-blue-700 border border-blue-100"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function StatusBadge({ label, variant = "neutral" }) {
  const styles = {
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    neutral: "bg-slate-100 text-slate-600 border-slate-200",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full border ${styles[variant]}`}
    >
      {variant === "success" && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
      {label}
    </span>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="py-6 space-y-8">
      <Seo
        title="Projects | Clement Samuel Marly"
        description="Explore live client websites (amsesman.com, pjm-id.com), enterprise software systems, academic builds, and ventures by Clement Samuel Marly."
        path="/projects"
      />
      {/* Header & Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div className="space-y-1.5">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Projects
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Selected client websites, enterprise systems, academic builds, and ventures.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {visibleProjects.map((project, idx) => {
          const isFeatured = Boolean(project.featured && project.liveUrl && project.images.length > 0);
          return (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`group flex flex-col justify-between bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 ${
                project.featured ? "md:col-span-2 xl:col-span-3" : ""
              }`}
            >
              <div
                className={
                  isFeatured
                    ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                    : "space-y-4"
                }
              >
                <div className={isFeatured ? "lg:col-span-5 space-y-4" : "space-y-4"}>
                  {/* Top Meta Row */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-0.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                        {project.subtitle}
                      </p>
                      <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge label={project.status.label} variant={project.status.variant} />
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold shadow-sm hover:from-blue-700 hover:to-indigo-700 transition"
                        >
                          <span>{project.liveLabel}</span>
                          <FaExternalLinkAlt className="text-[10px]" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed">{project.description}</p>

                  <TechBadges items={project.tech} />

                  {project.socialLinks && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {project.socialLinks.map(({ href, icon: Icon, label }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-blue-600 hover:border-blue-200 transition"
                        >
                          <Icon className="text-sm text-blue-600" />
                          <span>{label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Media Preview */}
                {project.images.length > 0 && (
                  <div className={isFeatured ? "lg:col-span-7" : "pt-2"}>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-xl overflow-hidden border border-slate-200 bg-slate-50 shadow-inner group/img"
                      >
                        <div className="flex items-center justify-between px-3.5 py-2 bg-slate-100 border-b border-slate-200/80">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                          </div>
                          <span className="text-xs font-medium text-slate-500 bg-white px-2.5 py-0.5 rounded border border-slate-200/80">
                            https://{project.liveLabel}
                          </span>
                          <span className="text-xs font-semibold text-blue-600 group-hover/img:underline">
                            Open ↗
                          </span>
                        </div>
                        <div className="overflow-hidden">
                          <img
                            src={project.images[0].src}
                            alt={project.images[0].alt}
                            className="w-full max-h-80 object-cover object-top group-hover/img:scale-[1.02] transition-transform duration-500"
                          />
                        </div>
                      </a>
                    ) : project.images.length > 1 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {project.images.map((img) => (
                          <img
                            key={img.alt}
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-44 object-contain rounded-xl bg-slate-50 border border-slate-200/80 p-1.5"
                          />
                        ))}
                      </div>
                    ) : (
                      <img
                        src={project.images[0].src}
                        alt={project.images[0].alt}
                        className="w-full max-h-60 object-contain rounded-xl bg-slate-50 border border-slate-200/80 p-1.5"
                      />
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
