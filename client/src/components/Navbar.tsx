"use client";

<<<<<<< HEAD
import { motion } from "framer-motion";
import Link from "next/link";
import { Menu, X, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
=======
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { cn } from "@/lib/utils";
import TransitionLink from "@/components/layout/TransitionLink";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
>>>>>>> feature/skills-ui
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
<<<<<<< HEAD

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
=======
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
>>>>>>> feature/skills-ui
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

<<<<<<< HEAD
  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "glass-dark py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tighter"
        >
          <Link href="/" className="text-gradient font-black">
            HARSH
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                href={link.href}
                className="text-sm font-medium text-foreground/70 hover:text-brand-primary transition-colors"
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
          <div className="flex items-center gap-4 ml-4 border-l border-white/10 pl-4">
            <Link href="https://github.com/Harshit-087" target="_blank" className="text-foreground/70 hover:text-white transition-colors">
              <FaGithub size={20} />
            </Link>
            <Link href="https://www.linkedin.com/in/harshitsingh-ai" target="_blank" className="text-foreground/70 hover:text-white transition-colors">
              <FaLinkedin size={20} />
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-foreground">
=======
  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", delay: 0.2 },
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className={cn(
        "fixed left-0 right-0 top-0 z-50 px-6 py-4 transition-all duration-300",
        scrolled ? "glass-dark py-3" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <TransitionLink href="/" className="text-2xl font-black tracking-tighter text-gradient">
          HARSH
        </TransitionLink>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <TransitionLink
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors",
                pathname === link.href
                  ? "text-brand-primary"
                  : "text-foreground/70 hover:text-brand-primary",
              )}
            >
              {link.name}
            </TransitionLink>
          ))}
          <div className="ml-4 flex items-center gap-4 border-l border-white/10 pl-4">
            <a
              href="https://github.com/Harshit-087"
              target="_blank"
              rel="noopener noreferrer"
              data-barba-prevent
              className="text-foreground/70 transition-colors hover:text-white"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/harshitsingh-ai"
              target="_blank"
              rel="noopener noreferrer"
              data-barba-prevent
              className="text-foreground/70 transition-colors hover:text-white"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>

        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="text-foreground"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
>>>>>>> feature/skills-ui
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

<<<<<<< HEAD
      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden glass-dark absolute top-full left-0 right-0 p-6 flex flex-col gap-4 border-t border-white/5"
        >
          {navLinks.map((link) => (
            <Link
=======
      {isOpen && (
        <div className="glass-dark absolute left-0 right-0 top-full flex flex-col gap-4 border-t border-white/5 p-6 md:hidden">
          {navLinks.map((link) => (
            <TransitionLink
>>>>>>> feature/skills-ui
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium"
            >
              {link.name}
<<<<<<< HEAD
            </Link>
          ))}
        </motion.div>
=======
            </TransitionLink>
          ))}
        </div>
>>>>>>> feature/skills-ui
      )}
    </nav>
  );
}
