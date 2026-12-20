"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (currentY < 80) {
        setVisible(true);
      } else if (currentY > lastScrollY.current) {
        setVisible(false); // scrolling down
      } else {
        setVisible(true); // scrolling up
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-4 z-50 w-full px-4 transition-transform duration-300 ease-out"
      style={{ transform: visible ? "translateY(0)" : "translateY(-130%)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Pill 1: name */}
        <div className="glass-panel rounded-full px-5 py-2.5">
          <a
            href="#home"
            className="inline-block font-display text-sm font-semibold text-accent transition-transform duration-300 hover:scale-110"
          >
            <span className="md:hidden">B</span>
            <span className="hidden md:inline">Bikash Dash</span>
          </a>
        </div>

        {/* Pill 2: links (desktop) / toggle + hamburger (mobile) */}
        <div className="glass-panel flex items-center gap-1 rounded-full px-2 py-2">
          <ul className="hidden items-center gap-6 px-3 md:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block text-sm text-text-secondary transition-all duration-300 hover:scale-110 hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <a
            href="/resume.pdf"
            download
            className="ml-1 hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 md:block"
          >
            Resume
          </a>

          {/* Hamburger, mobile only */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors hover:text-text-primary md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl px-6 py-4 md:hidden"
          >
            <ul className="flex flex-col items-center gap-4 text-center">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="inline-block text-base text-text-secondary transition-all duration-300 hover:scale-105 hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/resume.pdf"
                  download
                  className="block text-base text-accent"
                >
                  Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}