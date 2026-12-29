import { motion } from "framer-motion";
import { FaGraduationCap, FaAward, FaCertificate, FaTools, FaGlobe } from "react-icons/fa";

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
  "Engineering & DevOps": ["React.js", "Java", "Spring Boot", "JavaScript", "C", "Django", "Flutter", "PostgreSQL", "Docker", "Helm & YAML", "CI/CD Pipelines", "Tailwind CSS", "TestNG / QA Automation"],
  "AI & Emerging Tech": ["AI-Powered Development", "Responsible AI", "Prompt Engineering"],
  "Certifications": ["Fundamentals of Digital Marketing", "Marketing Management"],
  "Languages": ["Indonesian (Native / Bilingual)", "English (Professional Working)", "Chinese (Limited Working)"],
};

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto space-y-8 py-6"
    >
      {/* Bio */}
      <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
        <h2 className="text-3xl font-bold text-gray-900">About Me</h2>
        <div className="text-gray-700 leading-relaxed space-y-3 text-sm sm:text-base">
          <p>
            I’m a Technical Consultant at Verint and a Computer Science (Information Systems) graduate from the University of Indonesia with a passion for building scalable solutions and mentoring others.
          </p>
          <p>
            In my current role, I develop and maintain microservices-based full-stack enterprise applications using React.js and Java, alongside authoring Helm charts, container deployments, and CI/CD pipelines. Previously, I interned as an SDET at tiket.com and placed 2nd in the QA Autothon Nov’25.
          </p>
          <p>
            At UI, I served as a Teaching Assistant across multiple programming, operating systems, and agile development courses, and led technology, publication, and event initiatives in student organizations. I’m also interested in AI-powered development, responsible AI, and prompt engineering.
          </p>
          <p>
            Outside of engineering, I’m a photography enthusiast, competitive in sports, and the founder of JerseyCorner—an online store specializing in vintage football jerseys.
          </p>
        </div>
      </section>

      {/* Education & Honors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 text-blue-600">
            <FaGraduationCap className="text-xl" />
            <h3 className="text-xl font-semibold text-gray-900">Education</h3>
          </div>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.school} className="border-l-2 border-blue-200 pl-3.5 space-y-0.5">
                <h4 className="font-semibold text-gray-900 text-sm sm:text-base">{edu.school}</h4>
                <p className="text-sm text-gray-700">{edu.degree}</p>
                <p className="text-xs text-gray-500">{edu.period}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 text-amber-600">
            <FaAward className="text-xl" />
            <h3 className="text-xl font-semibold text-gray-900">Honors &amp; Awards</h3>
          </div>
          <ul className="list-disc ml-5 space-y-2 text-sm text-gray-700">
            {honors.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Skills, Certifications & Languages */}
      <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5 text-blue-600">
          <FaTools className="text-lg" />
          <h3 className="text-xl font-semibold text-gray-900">Skills, Certifications &amp; Languages</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="space-y-2">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-800">
                {category === "Certifications" && <FaCertificate className="text-blue-500" />}
                {category === "Languages" && <FaGlobe className="text-emerald-600" />}
                <span>{category}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 text-xs font-medium rounded-full bg-blue-50 text-blue-700 border border-blue-100"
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
