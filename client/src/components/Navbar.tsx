"use client";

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
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="glass-dark absolute left-0 right-0 top-full flex flex-col gap-4 border-t border-white/5 p-6 md:hidden">
          {navLinks.map((link) => (
            <TransitionLink
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium"
            >
              {link.name}
            </TransitionLink>
          ))}
        </div>
      )}
    </nav>
  );
}
