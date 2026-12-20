"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Code2, ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    name: "Taskcore",
    description:
      "Real-time task management app with live collaboration, built as an internship submission.",
    stack: ["Next.js", "TypeScript", "Socket.IO", "NextAuth.js"],
    github: "https://github.com/BikashxDash/Taskcore",
    live: "",
    image: "",
  },
  {
    name: "College Management System",
    description:
      "Role-based platform for attendance and academics with OTP-verified login. My primary solo project.",
    stack: ["Next.js", "PostgreSQL", "Prisma", "Socket.IO"],
    github: "https://github.com/BikashxDash/College-Management-System",
    live: "",
    image: "",
  },
  {
    name: "Ledger",
    description:
      "Budget tracker with a dark-gold aesthetic, built for both web and native Android.",
    stack: ["React", "Kotlin", "MVVM", "Room"],
    github: "https://github.com/BikashxDash/Ledger",
    live: "",
    image: "",
  },
  {
    name: "Habitual",
    description:
      "Habit tracker with a GitHub-style contribution heatmap and analytics dashboard.",
    stack: ["React", "Recharts"],
    github: "https://github.com/BikashxDash/Habitual",
    live: "",
    image: "",
  },
  {
    name: "Calculator",
    description:
      "A clean, functional calculator built with vanilla HTML, CSS, and JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/BikashxDash/Calculator",
    live: "https://supercalcculator.netlify.app/",
    image: "",
  },
];

const FEATURED = PROJECTS.slice(0, 3);
const MORE = PROJECTS.slice(3);

function Preview({ project, sizes }) {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--text-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--text-primary) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <span className="font-display absolute inset-0 z-0 flex items-center justify-center px-6 text-center text-2xl font-semibold text-text-secondary/40">
        {project.name}
      </span>
      {project.image && (
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes={sizes}
          className="relative z-10 object-cover"
        />
      )}
    </>
  );
}

function ActionButtons({ project, compact = false }) {
  const pad = compact ? "px-3 py-2 text-xs" : "px-4 py-2 text-sm";
  const hasLive = Boolean(project.live && project.live.trim());
  return (
    <div className="flex gap-2">
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border text-text-secondary transition-colors hover:text-text-primary ${pad}`}
      >
        <Code2 size={14} strokeWidth={1.75} />
        Code
      </a>
      {hasLive && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-full bg-accent text-white transition-opacity hover:opacity-90 ${pad}`}
        >
          <ExternalLink size={14} strokeWidth={1.75} />
          Live
        </a>
      )}
    </div>
  );
}

/* Mobile: fixed-height card, 60% image / 40% content */
function MobileCard({ project }) {
  return (
    <div className="squircle flex h-[480px] w-[82vw] max-w-[340px] shrink-0 snap-center flex-col overflow-hidden border border-border bg-surface">
      <div className="relative h-[60%] w-full overflow-hidden border-b border-border bg-bg">
        <Preview project={project} sizes="82vw" />
      </div>
      <div className="flex h-[40%] flex-col justify-between p-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-text-primary">
            {project.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-secondary">
            {project.description}
          </p>
        </div>
        <ActionButtons project={project} compact />
      </div>
    </div>
  );
}

/* Desktop / tablet card */
function ProjectCard({ project, index, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className={`squircle group relative overflow-hidden border border-border bg-surface transition-shadow duration-300 hover:shadow-2xl ${className}`}
    >
      <div className="relative h-48 w-full overflow-hidden border-b border-border bg-bg">
        <Preview project={project} sizes="(max-width: 1024px) 50vw, 33vw" />
      </div>

      <div className="p-7">
        <h3 className="font-display mb-2 text-xl font-semibold text-text-primary">
          {project.name}
        </h3>
        <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>
        <div className="mb-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border px-3 py-1 font-mono text-xs text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
        <ActionButtons project={project} />
      </div>
    </motion.div>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative w-full overflow-hidden px-6 py-24 md:px-16 md:py-32">
      <div
        className="pointer-events-none absolute -right-40 top-1/4 h-[400px] w-[400px] rounded-full opacity-[0.08] blur-3xl"
        style={{ background: "radial-gradient(circle, #4F46E5, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--text-primary) 1.5px, transparent 1.5px), linear-gradient(to bottom, var(--text-primary) 1.5px, transparent 1.5px)",
          backgroundSize: "48px 48px, 48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 inline-block rounded-full border border-border bg-surface-glass px-5 py-2 font-mono text-base text-text-secondary"
        >
          Work
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display mb-12 max-w-xl text-3xl font-semibold leading-snug text-text-primary md:mb-16 md:text-4xl"
        >
          Selected projects.
        </motion.h2>

        {/* MOBILE: all projects in one side-slide row */}
        <div className="md:hidden">
          <div className="scrollbar-hide -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4">
            {PROJECTS.map((project) => (
              <MobileCard key={project.name} project={project} />
            ))}
          </div>
          <p className="mt-2 text-center font-mono text-xs text-text-secondary">
            Swipe →
          </p>
        </div>

        {/* DESKTOP / TABLET: 3-card grid + side-scroll for the rest */}
        <div className="hidden md:block">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-3">
            {FEATURED.map((project, i) => (
              <ProjectCard key={project.name} project={project} index={i} />
            ))}
          </div>

          {MORE.length > 0 && (
            <div className="mt-12">
              <p className="mb-5 font-mono text-xs uppercase tracking-wider text-text-secondary">
                More projects — scroll →
              </p>
              <div className="scrollbar-hide -mx-16 flex snap-x snap-mandatory gap-6 overflow-x-auto px-16 pb-4">
                {MORE.map((project, i) => (
                  <ProjectCard
                    key={project.name}
                    project={project}
                    index={i}
                    className="w-[360px] shrink-0 snap-start"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
