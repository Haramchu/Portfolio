import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative flex flex-col min-h-screen overflow-x-clip bg-mesh-gradient text-slate-800">
        {/* Full-bleed architectural grid & atmospheric gradient accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%)]" />
          <div className="absolute -top-36 -left-28 h-[32rem] w-[32rem] rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute top-1/4 -right-28 h-[30rem] w-[30rem] rounded-full bg-indigo-400/20 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-[28rem] w-[28rem] rounded-full bg-sky-300/25 blur-3xl" />
          {/* Subtle diagonal light beam */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[75rem] h-72 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-sky-400/10 blur-3xl rotate-[-4deg]" />
        </div>

        <Navbar />
        <main className="relative z-10 flex-grow px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full">
          <div className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/experience" element={<Experience />} />
            </Routes>
          </div>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
