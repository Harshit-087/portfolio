"use client";

import PortraitImage from "@/components/PortraitImage";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import Skills from "@/components/Skills";

interface AboutPageProps {
  profile: {
    name?: string;
    shortBio?: string;
    email?: string;
  } | null;
  skills: Array<{ _id: string; title: string }>;
}

export default function AboutPage({ profile, skills }: AboutPageProps) {
  const ref = useGsapReveal<HTMLDivElement>([profile, skills]);

  return (
    <div ref={ref} className="pb-24 pt-28">
      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-2">
          <div data-reveal className="group relative">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-tr from-brand-primary to-brand-secondary opacity-20 blur-2xl transition-opacity group-hover:opacity-40" />
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <PortraitImage alt={profile?.name || "Profile Image"} />
            </div>
          </div>

          <div>
            <p
              data-reveal
              className="mb-4 text-sm font-bold uppercase tracking-widest text-brand-primary"
            >
              About Me
            </p>
            <h1
              data-reveal
              className="mb-6 text-4xl font-black tracking-tight md:text-5xl lg:text-6xl"
            >
              Building the future, one line of code at a time.
            </h1>
            <p
              data-reveal
              className="mb-8 text-lg leading-relaxed text-foreground/60"
            >
              {profile?.shortBio ||
                "I build modern web applications and AI-powered solutions. Passionate about LangChain, Next.js, and building scalable systems."}
            </p>
            <div data-reveal className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="mb-1 font-bold text-brand-primary">Email</h4>
                <p className="text-foreground/80">
                  {profile?.email||"harshit283773@gmail.com"}
                </p>
              </div>
              <div>
                <h4 className="mb-1 font-bold text-brand-primary">Location</h4>
                <p className="text-foreground/80">Remote / Worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Skills skills={skills} />
    </div>
  );
}
