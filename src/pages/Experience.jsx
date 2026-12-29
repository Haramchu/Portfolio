import { motion } from "framer-motion";
import Seo from "../components/Seo";

const EXPERIENCES = [
  {
    role: "Technical Consultant",
    org: "Verint",
    period: "Oct 2026 – Present",
    location: "Jakarta, Indonesia",
    type: "Full-time",
    active: true,
    bullets: [
      "Develop and maintain microservices-based full-stack enterprise applications using React.js (JavaScript) for frontend services and Java for backend services.",
      "Author and manage YAML configurations for Helm charts, container deployments, and CI/CD pipelines to automate builds, updates, and multi-environment rollouts.",
      "Contribute across the full development lifecycle—from feature implementation and service integration to troubleshooting and deployment support.",
    ],
  },
  {
    role: "Founder",
    org: "JerseyCorner",
    period: "Aug 2024 – Present",
    location: "West Jakarta, Indonesia",
    type: "Entrepreneurship",
    active: true,
    bullets: [
      "Built and manage an online store specializing in vintage football jerseys from legendary players such as Ronaldo, Beckham, and Zidane.",
      "Handle product management, customer engagement, pricing, and marketing through social media and e-commerce platforms.",
      "Built presence via Instagram, TikTok, and Linktree.",
    ],
  },
  {
    role: "Teaching Assistant – Information Systems Development Project",
    org: "University of Indonesia",
    period: "Jan 2026 – Jun 2026",
    location: "Depok, West Java · Hybrid",
    type: "Teaching",
    bullets: [
      "Assisted students in developing real-world information system projects for external clients using Scrum and sprint-based development methodologies.",
      "Guided teams through requirement analysis, system design, implementation, and documentation.",
      "Ensured adherence to sprint timelines, deliverables, and agile best practices (Course code: CSIM603229).",
    ],
  },
  {
    role: "Software Development Engineer in Test (SDET) Intern",
    org: "tiket.com",
    period: "Jul 2025 – Jan 2026",
    location: "West Jakarta, Indonesia",
    type: "Internship",
    bullets: [
      "Contributed to quality assurance for Non-Flight Transportation modules across web and mobile.",
      "Implemented automated tests using Java, Maven, TestNG, and CI/CD pipelines.",
      "Performed functional and API testing using Postman; logged bugs using Jira and TestRail.",
      "Collaborated with QA/dev teams to ensure UI/UX consistency and participated in agile sprints.",
    ],
  },
  {
    role: "Teaching Assistant – Programming Foundations 2",
    org: "University of Indonesia",
    period: "Jan 2025 – Jun 2025",
    location: "Depok, West Java",
    type: "Teaching",
    bullets: [
      "Guided 14 students in Java-based programming courses.",
      "Created tasks, reviewed labs, and answered questions (Course code: CSGE601021).",
    ],
  },
  {
    role: "Teaching Assistant – Introduction to Operating Systems",
    org: "University of Indonesia",
    period: "Jul 2024 – Dec 2024",
    location: "Depok, West Java",
    type: "Teaching",
    bullets: [
      "Assisted students in understanding C-based OS concepts.",
      "Supervised lab sessions and supported practical tasks.",
    ],
  },
  {
    role: "Teaching Assistant – Programming Foundations 2",
    org: "University of Indonesia",
    period: "Jan 2024 – Jun 2024",
    location: "Depok, West Java",
    type: "Teaching",
    bullets: [
      "Guided 14 students in Programming Foundations 2.",
      "Led lab sessions and discussed exercises (Course code: CSGE601021).",
    ],
  },
  {
    role: "Teaching Assistant – Programming Foundations 1",
    org: "University of Indonesia",
    period: "Aug 2023 – Jan 2024",
    location: "Depok, West Java",
    type: "Teaching",
    bullets: [
      "Assisted 14 students in foundational Java programming.",
      "Developed lab tasks and supported assessments (Course code: CSGE601020).",
    ],
  },
  {
    role: "2nd-in-Charge – TPDD Division",
    org: "KMK Fasilkom UI",
    period: "Jan 2024 – Dec 2024",
    location: "Depok, West Java",
    type: "Organization",
    bullets: [
      "Managed KMK’s website and Instagram content design.",
      "Led study clubs and helped organize events for new students.",
    ],
  },
  {
    role: "Event Coordinator",
    org: "KMK Fasilkom UI",
    period: "Jan 2023 – Jan 2024",
    location: "Depok, West Java",
    type: "Organization",
    bullets: ["Organized student bonding and spiritual development events."],
  },
  {
    role: "Staff of Editorial Marketing",
    org: "COMPFEST",
    period: "Jan 2024 – Dec 2024",
    location: "Depok, West Java · Hybrid",
    type: "Organization",
    bullets: [
      "Contributed articles to COMPFEST’s official Medium blog in both Indonesian and English.",
      "Delivered high-quality, well-researched, and engaging content to support the event’s digital presence.",
    ],
  },
  {
    role: "Competitive Games Committee",
    org: "Pesta Rakyat Komputer",
    period: "Jan 2023 – May 2024",
    location: "Depok, West Java",
    type: "Organization",
    bullets: [
      "Coordinated and scheduled matches for DOTA 2 tournaments (2023 & 2024 editions).",
    ],
  },
];

const TYPE_STYLES = {
  "Full-time": "bg-blue-50 text-blue-700 border-blue-200",
  Entrepreneurship: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Internship: "bg-indigo-50 text-indigo-700 border-indigo-200",
  Teaching: "bg-amber-50 text-amber-700 border-amber-200",
  Organization: "bg-slate-100 text-slate-700 border-slate-200",
};

export default function Experience() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="py-6 space-y-8"
    >
      <Seo
        title="Experience | Clement Samuel Marly"
        description="Professional experience of Clement Samuel Marly — Technical Consultant at Verint, QA Engineer Intern, Teaching Assistant at University of Indonesia, and Founder of JerseyCorner."
        path="/experience"
      />
      <div className="space-y-1.5">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Experience
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Professional consulting, QA engineering, teaching, entrepreneurship, and campus leadership.
        </p>
      </div>

      {/* Summary Sidebar + Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Current Role
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-2.5">
                Technical Consultant @ Verint
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Jakarta, Indonesia · Oct 2026 – Present</p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
                <p className="text-xl font-extrabold text-slate-900">12</p>
                <p className="text-xs text-slate-500">Total Roles</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
                <p className="text-xl font-extrabold text-blue-600">5x</p>
                <p className="text-xs text-slate-500">UI Teaching Asst.</p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Core Focus
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["React.js", "Java", "Microservices", "Helm & YAML", "CI/CD", "QA Automation"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-medium rounded-full bg-slate-50 text-slate-700 border border-slate-200/80"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </aside>

        {/* Timeline */}
        <div className="lg:col-span-8 relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2.5 sm:before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-slate-200 before:to-slate-200">
          {EXPERIENCES.map((item, idx) => (
          <motion.div
            key={`${item.role}-${item.period}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.03 }}
            className="relative"
          >
            {/* Timeline dot */}
            <span
              className={`absolute -left-[22px] sm:-left-[26px] top-6 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm ${
                item.active ? "bg-emerald-500 ring-4 ring-emerald-100" : "bg-blue-600"
              }`}
            />

            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.role} <span className="text-blue-600 font-semibold">· {item.org}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    {item.period} · {item.location}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full border ${
                    TYPE_STYLES[item.type] || TYPE_STYLES.Organization
                  }`}
                >
                  {item.active && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  {item.type}
                </span>
              </div>

              <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
        </div>
      </div>
    </motion.div>
  );
}
