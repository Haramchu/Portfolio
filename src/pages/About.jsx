import { motion } from "framer-motion";
import { FaGraduationCap, FaAward, FaCertificate, FaTools, FaGlobe } from "react-icons/fa";
import Seo from "../components/Seo";

const education = [
  {
    school: "University of Indonesia",
    degree: "Bachelor's degree, Computer Science (Information Systems)",
    period: "August 2022 – May 2026",
  },
  {
    school: "Canisius College (Kolese Kanisius)",
    degree: "Natural Sciences",
    period: "August 2016 – May 2022",
  },
];

const honors = [
  "2nd Place – QA Autothon Nov'25",
  "First Place – Biology Braniac Competition",
  "Semifinalist – University of Indonesia Biology Festival",
  "Participant – Olympiad International Medical Science and Application Competition (MEDSPIN)",
];

const skills = {
  "Engineering & DevOps": [
    "React.js",
    "Java",
    "Spring Boot",
    "JavaScript",
    "C",
    "Django",
    "Flutter",
    "PostgreSQL",
    "Docker",
    "Helm & YAML",
    "CI/CD Pipelines",
    "Tailwind CSS",
    "TestNG / QA Automation",
  ],
  "AI & Emerging Tech": ["AI-Powered Development", "Responsible AI", "Prompt Engineering"],
  Certifications: ["Fundamentals of Digital Marketing", "Marketing Management"],
  Languages: [
    "Indonesian (Native / Bilingual)",
    "English (Professional Working)",
    "Chinese (Limited Working)",
  ],
};

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="space-y-8 py-6"
    >
      <Seo
        title="About | Clement Samuel Marly"
        description="Learn about Clement Samuel Marly's background, University of Indonesia Computer Science education, awards, certifications, and full-stack engineering toolkit."
        path="/about"
      />
      <div className="space-y-1.5">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          About Me
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Background, education, awards, and technical toolkit.
        </p>
      </div>

      {/* Bio & Quick Facts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-8 bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="text-slate-700 leading-relaxed space-y-3.5 text-sm sm:text-base">
            <p>
              I’m a <strong className="text-slate-900">Technical Consultant at Verint</strong> and a Computer Science (Information Systems) graduate from the{" "}
              <strong className="text-slate-900">University of Indonesia</strong> with a passion for building scalable solutions and mentoring others.
            </p>
            <p>
              In my current role, I develop and maintain microservices-based full-stack enterprise applications using React.js and Java, alongside authoring Helm charts, container deployments, and CI/CD pipelines. Previously, I interned as an SDET at{" "}
              <strong className="text-slate-900">tiket.com</strong> and placed 2nd in the{" "}
              <strong className="text-slate-900">QA Autothon Nov’25</strong>.
            </p>
            <p>
              At UI, I served as a Teaching Assistant across multiple programming, operating systems, and agile development courses, and led technology, publication, and event initiatives in student organizations. I’m also interested in AI-powered development, responsible AI, and prompt engineering.
            </p>
            <p>
              Outside of engineering, I’m a photography enthusiast, competitive in sports, and the founder of{" "}
              <strong className="text-slate-900">JerseyCorner</strong>—an online store specializing in vintage football jerseys.
            </p>
          </div>
        </section>

        <aside className="lg:col-span-4 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white rounded-2xl p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
              Snapshot
            </p>
            <h3 className="text-xl font-bold">At a Glance</h3>
          </div>
          <dl className="space-y-3.5 text-sm">
            <div className="border-b border-white/10 pb-2.5">
              <dt className="text-xs text-slate-400">Current Role</dt>
              <dd className="font-semibold text-white">Technical Consultant @ Verint</dd>
            </div>
            <div className="border-b border-white/10 pb-2.5">
              <dt className="text-xs text-slate-400">Education</dt>
              <dd className="font-semibold text-white">B.Comp.Sc. · University of Indonesia</dd>
            </div>
            <div className="border-b border-white/10 pb-2.5">
              <dt className="text-xs text-slate-400">Location</dt>
              <dd className="font-semibold text-white">Jakarta, Indonesia</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Specialties</dt>
              <dd className="font-semibold text-blue-200">
                Full-Stack · Microservices · DevOps · QA
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* Education & Honors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg">
              <FaGraduationCap />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Education</h3>
          </div>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.school} className="border-l-2 border-blue-300 pl-4 space-y-0.5">
                <h4 className="font-bold text-slate-900 text-sm sm:text-base">{edu.school}</h4>
                <p className="text-sm text-slate-700">{edu.degree}</p>
                <p className="text-xs font-medium text-slate-500">{edu.period}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-lg">
              <FaAward />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Honors &amp; Awards</h3>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {honors.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Skills, Certifications & Languages */}
      <section className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-lg">
            <FaTools />
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            Skills, Certifications &amp; Languages
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                {category === "Certifications" && <FaCertificate className="text-blue-500" />}
                {category === "Languages" && <FaGlobe className="text-emerald-600" />}
                <span>{category}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-slate-50 text-slate-700 border border-slate-200/80 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 transition"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
