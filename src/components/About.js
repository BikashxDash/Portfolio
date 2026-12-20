"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative w-full overflow-hidden px-6 py-24 md:px-16 md:py-32">
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[400px] w-[400px] rounded-full opacity-[0.08] blur-3xl"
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

      <div className="relative mx-auto max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 inline-block rounded-full border border-border bg-surface-glass px-5 py-2 font-mono text-base text-text-secondary"
        >
          About
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display mb-8 max-w-2xl text-3xl font-semibold leading-snug text-text-primary md:text-4xl"
        >
          A bit more about me.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-5 text-base leading-relaxed text-text-secondary md:text-lg"
        >
          <p>
            I am a final-year B.Tech CSE student at BPUT who likes building
            complete products, from database schema to the last pixel. Java is
            my primary interview language, and I work full-stack with Next.js,
            Node.js and PostgreSQL.
          </p>
          <p>
            Right now I am preparing for GATE and SDE placements, with DSA and
            system design as my focus, and aiming for off-campus SDE roles.
          </p>
        </motion.div>
      </div>
    </section>
  );
}