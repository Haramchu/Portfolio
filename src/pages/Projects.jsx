import { motion } from "framer-motion";
import { FaInstagram, FaTiktok } from "react-icons/fa";
import { BiLinkExternal } from "react-icons/bi";

import amertaImg from "../assets/amerta-dashboard.jpg";
import jersey1Img from "../assets/jersey-1.png";
import jersey2Img from "../assets/jersey-2.png";
import jersey3Img from "../assets/jersey-3.png";
import careerDayImg from "../assets/Career-day.png";
import apapmedikaImg from "../assets/Apapmedika.png";
import ravenreadsImg from "../assets/ravenreads.png";
import gameshopImg from "../assets/gameshop.png";

function TechBadges({ items }) {
  return (
    <div className="flex flex-wrap gap-2 pt-1">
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
    neutral: "bg-gray-100 text-gray-600 border-gray-200",
  };
  return (
    <span
      className={`inline-block px-2.5 py-0.5 text-xs font-medium rounded-full border ${styles[variant]}`}
    >
      {label}
    </span>
  );
}

export default function Projects() {
  return (
    <div className="py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto space-y-6"
      >
        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-gray-900">Projects</h2>
          <p className="text-sm text-gray-600">
            Selected enterprise, academic, community, and entrepreneurial work.
          </p>
        </div>

        {/* Verint Enterprise Microservices */}
        <div className="border border-gray-200 p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-semibold text-gray-900">
              Enterprise Microservices &amp; CI/CD Platform – Verint
            </h3>
            <StatusBadge label="Internal enterprise project" variant="neutral" />
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">
            Develop and maintain microservices-based full-stack enterprise applications using React.js for frontend services and Java for backend services. Author YAML configurations for Helm charts, container deployments, and CI/CD pipelines to automate builds, updates, and multi-environment rollouts.
          </p>
          <TechBadges items={["React.js", "Java", "Helm", "YAML", "Docker", "CI/CD"]} />
        </div>

        {/* Amerta */}
        <div className="border border-gray-200 p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-semibold text-gray-900">
              Amerta – Enterprise Information System
            </h3>
            <StatusBadge label="Internal company project" variant="neutral" />
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">
            Developed an internal EIS for PT Amerta Sukses Manunggal to manage inventory, employees, customers, goods, and financials. Included an analytics dashboard and CRUD modules across all entities.
          </p>
          <TechBadges items={["Spring Boot", "React.js", "PostgreSQL", "Cloud Run", "Vercel"]} />
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <img
              src={amertaImg}
              alt="Amerta dashboard"
              className="w-full h-44 object-contain rounded-lg bg-gray-50 border border-gray-100 p-1"
            />
          </div>
        </div>

        {/* JerseyCorner */}
        <div className="border border-gray-200 p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-semibold text-gray-900">
              JerseyCorner – Vintage Jersey Store
            </h3>
            <StatusBadge label="Active store" variant="success" />
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">
            Built and manage an online store specializing in vintage football jerseys from legendary players such as Ronaldo, Beckham, and Zidane. Handle product management, customer engagement, pricing, and marketing through social media and e-commerce platforms.
          </p>
          <TechBadges items={["Instagram", "TikTok", "Linktree", "E-Commerce"]} />

          <div className="flex items-center gap-5 text-xl text-blue-600 pt-1">
            <a href="https://linktr.ee/jerseycornerofficial" target="_blank" rel="noopener noreferrer" title="Linktree" className="hover:text-blue-800 transition">
              <BiLinkExternal />
            </a>
            <a href="https://www.instagram.com/jerseycornerofficial/" target="_blank" rel="noopener noreferrer" title="Instagram" className="hover:text-blue-800 transition">
              <FaInstagram />
            </a>
            <a href="https://www.tiktok.com/@jerseycornerofficial" target="_blank" rel="noopener noreferrer" title="TikTok" className="hover:text-blue-800 transition">
              <FaTiktok />
            </a>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <img
              src={jersey1Img}
              alt="Jersey product 1"
              className="w-full h-48 object-contain rounded-lg bg-gray-50 border border-gray-100 p-1"
            />
            <img
              src={jersey2Img}
              alt="Jersey product 2"
              className="w-full h-48 object-contain rounded-lg bg-gray-50 border border-gray-100 p-1"
            />
            <img
              src={jersey3Img}
              alt="Jersey product 3"
              className="w-full h-48 object-contain rounded-lg bg-gray-50 border border-gray-100 p-1"
            />
          </div>
        </div>

        {/* KMK Fasilkom UI Website */}
        <div className="border border-gray-200 p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-semibold text-gray-900">
              KMK Fasilkom UI Website
            </h3>
            <StatusBadge label="Community organization" variant="neutral" />
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">
            Developed and maintained the official website for KMK Fasilkom UI as 2nd-in-Charge of the Technology, Publication, Design, and Documentation (TPDD) division, supporting student community publications, study clubs, and event information.
          </p>
          <TechBadges items={["Web Development", "Maintenance", "UI/UX & Design"]} />
        </div>

        {/* Career Day Enrollment Platform */}
        <div className="border border-gray-200 p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-semibold text-gray-900">
              Career Day Enrollment Platform – Canisius College
            </h3>
            <StatusBadge label="Deployed for school event" variant="success" />
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">
            Developed a web platform for Canisius College’s Career Day to manage student talk/session enrollment. Students could browse and enroll directly into talks via a React frontend with Supabase as the database. Includes an admin panel for teachers to track enrollments, view capacity, and validate rules such as preventing double booking or joining full sessions.
          </p>
          <TechBadges items={["React", "Supabase", "Tailwind CSS"]} />
          <div className="mt-4">
            <img
              src={careerDayImg}
              alt="Career Day Enrollment Platform"
              className="w-full max-h-80 object-contain rounded-lg bg-gray-50 border border-gray-100 p-1"
            />
          </div>
        </div>

        {/* ApapMedika */}
        <div className="border border-gray-200 p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-semibold text-gray-900">
              ApapMedika – Hospital Information System
            </h3>
            <StatusBadge label="Archived · hosting expired" variant="warning" />
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">
            Built a microservice-based hospital information system for managing appointments, billing, inpatient reservations, pharmacy, and insurance claims. Developed as a team project with full API documentation, front-end (web &amp; mobile), and CI/CD integration.
          </p>
          <TechBadges items={["Spring Boot", "React", "Flutter", "PostgreSQL", "Docker"]} />
          <div className="mt-4">
            <img
              src={apapmedikaImg}
              alt="ApapMedika dashboard"
              className="w-full max-h-80 object-contain rounded-lg bg-gray-50 border border-gray-100 p-1"
            />
          </div>
        </div>

        {/* RavenReads */}
        <div className="border border-gray-200 p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-semibold text-gray-900">RavenReads</h3>
            <StatusBadge label="Archived · hosting expired" variant="warning" />
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">
            A Harry Potter-themed reading platform allowing users to borrow books, take quizzes, and join forums. Built in a team as part of a university project.
          </p>
          <TechBadges items={["Django", "Flutter"]} />
          <div className="mt-4">
            <img
              src={ravenreadsImg}
              alt="RavenReads"
              className="w-full max-h-80 object-contain rounded-lg bg-gray-50 border border-gray-100 p-1"
            />
          </div>
        </div>

        {/* Gameshop */}
        <div className="border border-gray-200 p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-semibold text-gray-900">Gameshop</h3>
            <StatusBadge label="Archived · hosting expired" variant="warning" />
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">
            A simple e-commerce simulation site where users could sign up and purchase virtual games. Designed to demonstrate user auth and transaction flow.
          </p>
          <TechBadges items={["Django", "Bootstrap", "HTML"]} />
          <div className="mt-4">
            <img
              src={gameshopImg}
              alt="Gameshop"
              className="w-full max-h-80 object-contain rounded-lg bg-gray-50 border border-gray-100 p-1"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
