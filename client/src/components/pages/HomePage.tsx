"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import PortraitImage from "@/components/PortraitImage";
import TransitionLink from "@/components/layout/TransitionLink";
import { useGsapReveal } from "@/hooks/useGsapReveal";

interface HomePageProps {
  profile: {
    name?: string;
    shortBio?: string;
  } | null;
}

export default function HomePage({ profile }: HomePageProps) {
  const ref = useGsapReveal<HTMLElement>([profile]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="relative z-10">
          <div
            data-reveal
            className="mb-8 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-brand-primary"
          >
            <Sparkles size={16} />
            <span>Available for new opportunities</span>
          </div>

          <h1
            data-reveal
            className="mb-6 text-5xl font-black tracking-tight md:text-7xl lg:text-8xl"
          >
            I build <span className="text-gradient">exceptional</span>
            <br />
            digital experiences.
          </h1>

          <p
            data-reveal
            className="mb-10 max-w-xl text-lg text-foreground/60 md:text-xl"
          >
            {profile?.shortBio ||
              "Full Stack Engineer specializing in AI-integrated applications and high-performance web systems."}
          </p>

          <div data-reveal className="flex flex-col items-start gap-4 sm:flex-row">
            <TransitionLink
              href="/projects"
              className="group flex items-center gap-2 rounded-full bg-brand-primary px-8 py-4 font-bold transition-all hover:scale-105 hover:bg-brand-primary/90 active:scale-95"
            >
              View My Work
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </TransitionLink>
            <TransitionLink
              href="/contact"
              className="rounded-full glass px-8 py-4 font-bold transition-all hover:scale-105 hover:bg-white/5 active:scale-95"
            >
              Contact Me
            </TransitionLink>
          </div>
        </div>

        <div data-reveal className="relative z-10 flex justify-center lg:justify-end">
          <div className="group relative w-full max-w-md">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand-primary to-brand-secondary opacity-20 blur-2xl transition-opacity group-hover:opacity-40" />
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-white/5 glass-dark">
              <PortraitImage
                alt={profile?.name || "Portrait illustration"}
                priority
              />
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-2xl glass-dark px-4 py-3 text-sm font-bold">
              <span className="text-brand-primary">3D Studio</span> · Live scene
            </div>
          </div>
        </div>
      </div>

      <div
        data-reveal
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-foreground/40">
          Explore
        </span>
        <div className="h-12 w-px bg-gradient-to-b from-brand-primary to-transparent" />
      </div>
    </section>
  );
}
