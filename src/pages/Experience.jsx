import { motion } from "framer-motion";

export default function Experience() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <h2 className="text-2xl font-semibold mb-4">Experience</h2>

      {/* Verint */}
      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">Technical Consultant – Verint</h3>
        <p className="text-sm text-gray-500">Oct 2026 – Present · Jakarta, Indonesia</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Develop and maintain microservices-based full-stack enterprise applications using React.js (JavaScript) for frontend services and Java for backend services.</li>
          <li>Author and manage YAML configurations for Helm charts, container deployments, and CI/CD pipelines to automate builds, updates, and multi-environment rollouts.</li>
          <li>Contribute across the full development lifecycle—from feature implementation and service integration to troubleshooting and deployment support.</li>
        </ul>
      </div>

      {/* JerseyCorner */}
      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">Founder – JerseyCorner</h3>
        <p className="text-sm text-gray-500">Aug 2024 – Present · West Jakarta, Indonesia</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Built and manage an online store specializing in vintage football jerseys from legendary players such as Ronaldo, Beckham, and Zidane.</li>
          <li>Handle product management, customer engagement, pricing, and marketing through social media and e-commerce platforms.</li>
          <li>Built presence via Instagram, TikTok, and Linktree.</li>
        </ul>
      </div>

      {/* Information Systems Development Project Teaching Assistant */}
      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">Teaching Assistant – Information Systems Development Project</h3>
        <p className="text-sm text-gray-500">Jan 2026 – Jun 2026 · University of Indonesia · Contract · Depok, West Java, Indonesia · Hybrid</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Assisted students in developing real-world information system projects for external clients using Scrum and sprint-based development methodologies.</li>
          <li>Guided teams through requirement analysis, system design, implementation, and documentation.</li>
          <li>Ensured adherence to sprint timelines, deliverables, and agile best practices.</li>
          <li>Course code: CSIM603229</li>
        </ul>
      </div>

      {/* tiket.com SDET Internship */}
      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">Software Developer Engineer in Test Intern – tiket.com</h3>
        <p className="text-sm text-gray-500">Jul 2025 – Jan 2026 · West Jakarta</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Contributed to quality assurance for Non-Flight Transportation modules across web and mobile.</li>
          <li>Implemented automated tests using Java, Maven, TestNG, and CI/CD pipelines.</li>
          <li>Performed functional and API testing using Postman; logged bugs using Jira and TestRail.</li>
          <li>Collaborated with QA/dev teams to ensure UI/UX consistency and participated in agile sprints.</li>
        </ul>
      </div>

      {/* TA Roles (separated) */}
      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">Teaching Assistant – Programming Foundations 2</h3>
        <p className="text-sm text-gray-500">Jan 2025 – Jun 2025 · University of Indonesia</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Guided 14 students in Java-based programming courses.</li>
          <li>Created tasks, reviewed labs, and answered questions.</li>
          <li>Course code: CSGE601021</li>
        </ul>
      </div>

      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">Teaching Assistant – Introduction to Operating Systems</h3>
        <p className="text-sm text-gray-500">Jul 2024 – Dec 2024 · University of Indonesia</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Assisted students in understanding C-based OS concepts.</li>
          <li>Supervised lab sessions and supported practical tasks.</li>
        </ul>
      </div>

      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">Teaching Assistant – Programming Foundations 2</h3>
        <p className="text-sm text-gray-500">Jan 2024 – Jun 2024 · University of Indonesia</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Guided 14 students in Programming Foundations 1.</li>
          <li>Led lab sessions and discussed exercises.</li>
          <li>Course code: CSGE601021</li>
        </ul>
      </div>

      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">Teaching Assistant – Programming Foundations 1</h3>
        <p className="text-sm text-gray-500">Aug 2023 – Jan 2024 · University of Indonesia</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Assisted 14 students in foundational Java programming.</li>
          <li>Developed lab tasks and supported assessments.</li>
          <li>Course code: CSGE601020</li>
        </ul>
      </div>

      {/* KMK & Pesta Rakyat */}
      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">2nd-in-Charge – TPDD Division, KMK Fasilkom UI</h3>
        <p className="text-sm text-gray-500">Jan 2024 – Dec 2024 · Depok</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Managed KMK’s website and Instagram content design.</li>
          <li>Led study clubs and helped organize events for new students.</li>
        </ul>
      </div>

      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">Event Coordinator – KMK Fasilkom UI</h3>
        <p className="text-sm text-gray-500">Jan 2023 – Jan 2024 · Depok</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Organized student bonding and spiritual development events.</li>
        </ul>
      </div>

      {/* COMPFEST Editorial Marketing */}
      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">Staff of Editorial Marketing – COMPFEST</h3>
        <p className="text-sm text-gray-500">Jan 2024 – Dec 2024 · Depok, West Java, Indonesia · Hybrid</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Contributed articles to COMPFEST’s official Medium blog in both Indonesian and English.</li>
          <li>Delivered high-quality, well-researched, and engaging content to support the event’s digital presence.</li>
        </ul>
      </div>

      <div className="border p-6 rounded-lg shadow-sm space-y-2 bg-white">
        <h3 className="text-lg font-semibold">Committee – Pesta Rakyat Komputer</h3>
        <p className="text-sm text-gray-500">Jan 2023 – May 2024 · Depok</p>
        <ul className="list-disc ml-5 text-gray-700 text-sm">
          <li>Coordinated and scheduled matches for DOTA 2 tournaments (2023 & 2024 editions).</li>
        </ul>
      </div>
    </motion.div>
  );
}
