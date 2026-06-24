"use client";

import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useGsapReveal } from "@/hooks/useGsapReveal";

interface ContactPageProps {
  profile: {
    email?: string;
    name?: string;
  } | null;
}

export default function ContactPage({ profile }: ContactPageProps) {
  const ref = useGsapReveal<HTMLElement>([profile]);
  const email = profile?.email || "harshit283773@gmail.com";

  return (
    <section ref={ref} className="flex min-h-[80vh] items-center pb-24 pt-28">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden rounded-[3rem] glass-dark p-12 md:p-24">
          <div className="absolute right-0 top-0 h-64 w-64 bg-brand-primary/20 blur-[100px]" />
          <div className="absolute bottom-0 left-0 h-64 w-64 bg-brand-secondary/20 blur-[100px]" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <p
              data-reveal
              className="mb-4 text-sm font-bold uppercase tracking-widest text-brand-primary"
            >
              Contact
            </p>
            <h1
              data-reveal
              className="mb-8 text-4xl font-black tracking-tight md:text-7xl"
            >
              Let&apos;s build something
              <br />
              <span className="text-gradient">legendary.</span>
            </h1>
            <p
              data-reveal
              className="mx-auto mb-12 max-w-xl text-xl text-foreground/60"
            >
              Currently looking for new opportunities and interesting projects
              to collaborate on.
            </p>

            <div
              data-reveal
              className="mb-12 flex flex-col items-center justify-center gap-6 sm:flex-row"
            >
              <a
                href={`mailto:${email}`}
                data-barba-prevent
                className="inline-flex items-center gap-3 rounded-full bg-white px-12 py-6 font-black text-black transition-transform hover:scale-105 active:scale-95"
              >
                <Mail size={20} />
                Get In Touch
              </a>
            </div>

            <div
              data-reveal
              className="flex flex-wrap items-center justify-center gap-8 text-foreground/60"
            >
              <span className="inline-flex items-center gap-2">
                <Mail size={16} className="text-brand-primary" />
                {email}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-brand-primary" />
                Remote / Worldwide
              </span>
            </div>

            <div
              data-reveal
              className="mt-12 flex items-center justify-center gap-6"
            >
              <a
                href="https://github.com/Harshit-087"
                target="_blank"
                rel="noopener noreferrer"
                data-barba-prevent
                className="rounded-full glass p-4 transition-colors hover:bg-white/10"
              >
                <FaGithub size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/harshitsingh-ai"
                target="_blank"
                rel="noopener noreferrer"
                data-barba-prevent
                className="rounded-full glass p-4 transition-colors hover:bg-white/10"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
