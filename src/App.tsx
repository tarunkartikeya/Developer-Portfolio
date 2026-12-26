import React, { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  Mail,
  MapPin,
  ExternalLink,
  Printer,
  GraduationCap,
  Award,
  Code2,
  Layers,
  CheckCircle2,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import { profileData } from "./data/profile";
import heroImg from "./assets/hero.jpg";

const GithubIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className,
}) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className,
}) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f8fafc] text-slate-800 selection:bg-indigo-600/20 selection:text-slate-900">
        {/* Sticky Minimal Header */}
        <header className="no-print sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <a
              href="#top"
              className="font-outfit font-bold text-base sm:text-lg tracking-tight text-[#0f172a] hover:text-indigo-600 transition-colors"
            >
              {profileData.shortName}
              <span className="text-indigo-600">.</span>
            </a>

            {/* Desktop Nav */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-indigo-600 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-indigo-600 transition-colors"
              >
                <GithubIcon size={15} />
                GitHub
              </a>
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0f172a] text-white text-xs font-semibold hover:bg-indigo-600 transition-colors cursor-pointer"
              >
                <Printer size={14} />
                Print / Resume PDF
              </button>
            </nav>

            {/* Mobile Nav Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-medium text-slate-700 hover:text-indigo-600 py-1"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 flex flex-wrap gap-2 border-t border-slate-100">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700"
                >
                  <GithubIcon size={14} />
                  GitHub
                </a>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700"
                >
                  <LinkedinIcon size={14} />
                  LinkedIn
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handlePrint();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0f172a] text-white text-xs font-semibold"
                >
                  <Printer size={14} />
                  Print / Resume PDF
                </button>
              </div>
            </div>
          )}
        </header>

        <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16 sm:space-y-20">
          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-[#0f172a] text-slate-100 rounded-2xl p-6 sm:p-10 md:p-12 shadow-sm border border-slate-800"
          >
            <div className="flex flex-col-reverse md:flex-row md:items-center gap-8 md:gap-10">
              <div className="flex-1 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  {profileData.status}
                </div>

                <div className="space-y-2">
                  <h1 className="font-outfit font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-tight tracking-tight text-white">
                    {profileData.fullName}
                  </h1>
                  <p className="font-outfit text-sm sm:text-base font-medium text-indigo-300 tracking-wide">
                    {profileData.headline}
                  </p>
                </div>

                <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed max-w-2xl">
                  {profileData.summary}
                </p>

                {/* Verified Academic & Location Meta */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap size={16} className="text-indigo-400 shrink-0" />
                    {profileData.university} · CGPA {profileData.cgpa}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Code2 size={16} className="text-indigo-400 shrink-0" />
                    Primary Language: {profileData.primaryLanguage}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={16} className="text-indigo-400 shrink-0" />
                    {profileData.location}
                  </span>
                </div>

                {/* Primary CTAs */}
                <div className="no-print flex flex-wrap gap-3 pt-2">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors"
                  >
                    Featured Projects
                    <ArrowUpRight size={15} />
                  </a>
                  <a
                    href={profileData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-sm font-semibold transition-colors"
                  >
                    <GithubIcon size={15} />
                    GitHub
                  </a>
                  <a
                    href={profileData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-sm font-semibold transition-colors"
                  >
                    <LinkedinIcon size={15} />
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-sm font-semibold transition-colors"
                  >
                    <Mail size={15} />
                    Email
                  </a>
                </div>
              </div>

              {/* Profile Photo */}
              <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-800 shrink-0 shadow-lg">
                <img
                  src={heroImg}
                  alt={profileData.fullName}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </motion.section>

          {/* Featured Projects Section */}
          <section id="projects" className="scroll-mt-24 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <h2 className="font-outfit font-bold text-2xl sm:text-3xl text-[#0f172a] tracking-tight">
                  Featured Projects
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Six flagship repositories matching my pinned GitHub profile — verified source implementations.
                </p>
              </div>
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors shrink-0"
              >
                All repositories
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {profileData.projects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between gap-5 shadow-xs hover:border-indigo-300 hover:shadow-md transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                          {String(idx + 1).padStart(2, "0")} · {project.category}
                        </span>
                        <h3 className="font-outfit font-bold text-xl text-[#0f172a] mt-0.5">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm leading-relaxed text-slate-600">
                      <p>
                        <strong className="text-slate-800 font-semibold">Problem:</strong>{" "}
                        {project.problem}
                      </p>
                      <p>
                        <strong className="text-slate-800 font-semibold">Implementation:</strong>{" "}
                        {project.implementation}
                      </p>
                    </div>

                    <ul className="space-y-1.5">
                      {project.achievements.map((item, aIdx) => (
                        <li
                          key={aIdx}
                          className="flex items-start gap-2 text-[13px] leading-snug text-slate-700"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-indigo-600 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200/70 text-[11px] font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-3 border-t border-slate-100">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0f172a] hover:bg-indigo-600 text-white text-xs font-semibold transition-colors"
                    >
                      <GithubIcon size={14} />
                      GitHub Repository
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-indigo-50 border border-slate-300 text-slate-800 text-xs font-semibold transition-colors"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* Technical Skills Section */}
          <section id="skills" className="scroll-mt-24 space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <h2 className="font-outfit font-bold text-2xl sm:text-3xl text-[#0f172a] tracking-tight flex items-center gap-2.5">
                <Layers size={24} className="text-indigo-600" aria-hidden="true" />
                Technical Skills
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Verified from implemented repositories and completed coursework.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {profileData.skills.map((group) => (
                <div
                  key={group.category}
                  className="bg-white rounded-xl border border-slate-200 p-5 space-y-3"
                >
                  <h3 className="font-outfit font-bold text-sm text-[#0f172a]">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200/80 text-xs text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Certifications */}
          <section
            id="education"
            className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
              <h2 className="font-outfit font-bold text-xl sm:text-2xl text-[#0f172a] flex items-center gap-2">
                <GraduationCap size={22} className="text-indigo-600" aria-hidden="true" />
                Education
              </h2>
              <div className="space-y-5">
                {profileData.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="border-l-2 border-indigo-600 pl-4 space-y-1"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-outfit font-bold text-base text-[#0f172a]">
                        {edu.degree}
                      </h3>
                      <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                        {edu.score}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">
                      {edu.institution} · {edu.year}
                    </p>
                    <p className="text-xs text-slate-500 pt-0.5">
                      Coursework: {edu.coursework.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
              <h2 className="font-outfit font-bold text-xl sm:text-2xl text-[#0f172a] flex items-center gap-2">
                <Award size={22} className="text-indigo-600" aria-hidden="true" />
                Certifications
              </h2>
              <ul className="space-y-3">
                {profileData.certifications.map((cert) => (
                  <li
                    key={cert.name}
                    className="pb-3 border-b border-slate-100 last:border-0 last:pb-0"
                  >
                    <p className="text-sm font-semibold text-[#0f172a] leading-snug">
                      {cert.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {cert.issuer} · {cert.date}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Languages
                </h3>
                <p className="text-xs text-slate-700">
                  {profileData.languages
                    .map((l) => `${l.name} (${l.proficiency})`)
                    .join(" · ")}
                </p>
              </div>
            </div>
          </section>

          {/* Contact & Resume Section */}
          <section
            id="contact"
            className="scroll-mt-24 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-xl">
              <h2 className="font-outfit font-bold text-2xl text-[#0f172a]">
                Get in Touch
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Seeking internship opportunities in Software Engineering, Java Backend Development,
                Cloud Computing, DevOps, and AI/ML. Feel free to reach out directly via email or
                LinkedIn.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
              >
                <Mail size={15} />
                {profileData.email}
              </a>
              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors"
              >
                <LinkedinIcon size={15} />
                LinkedIn
              </a>
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors"
              >
                <GithubIcon size={15} />
                GitHub
              </a>
              <button
                onClick={handlePrint}
                className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Printer size={15} />
                Print / Save PDF
              </button>
            </div>
          </section>
        </main>

        <footer className="border-t border-slate-200 bg-white mt-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              © {new Date().getFullYear()} {profileData.fullName}
            </span>
            <span>
              {profileData.university} · B.Tech CSE · {profileData.cgpa} CGPA
            </span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
};

export default App;
