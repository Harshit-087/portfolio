<<<<<<< HEAD
export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 text-center text-foreground/40 text-sm">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p>&copy; {new Date().getFullYear()} Harsh. Built with Next.js & Sanity.</p>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
=======
"use client";

import TransitionLink from "@/components/layout/TransitionLink";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 text-center text-sm text-foreground/40">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Harsh. Built with Next.js, R3F & GSAP.</p>
          <div className="flex gap-6">
            <TransitionLink href="/about" className="transition-colors hover:text-white">
              About
            </TransitionLink>
            <TransitionLink href="/projects" className="transition-colors hover:text-white">
              Projects
            </TransitionLink>
            <TransitionLink href="/contact" className="transition-colors hover:text-white">
              Contact
            </TransitionLink>
>>>>>>> feature/skills-ui
          </div>
        </div>
      </div>
    </footer>
  );
}
