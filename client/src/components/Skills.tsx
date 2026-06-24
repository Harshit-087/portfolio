"use client";

<<<<<<< HEAD
import { motion } from "framer-motion";
import { 
  SiNodedotjs, 
  SiExpress, 
  SiReact, 
  SiNextdotjs, 
  SiRedis, 
  SiDocker, 
  SiTypescript, 
  SiTailwindcss, 
  SiMongodb, 
  SiPostgresql, 
  SiPrisma, 
  SiLangchain,
  SiReactquery,
  SiRedux,
  SiPytorch
} from "react-icons/si";
import { Cpu } from "lucide-react";

const iconMap: Record<string, any> = {
  "Node.js": SiNodedotjs,
  "Express": SiExpress,
  "React": SiReact,
  "Next.js": SiNextdotjs,
  "Redis": SiRedis,
  "Docker": SiDocker,
  "TypeScript": SiTypescript,
  "TailwindCSS": SiTailwindcss,
  "MongoDB": SiMongodb,
  "Postgres": SiPostgresql,
  "Prisma": SiPrisma,
  "ML": SiPytorch,
  "LangChain": SiLangchain,
  "ReactQuery": SiReactquery,
  "Redux": SiRedux,
};

export default function Skills({ skills }: { skills: any[] }) {
  return (
    <section id="skills" className="py-24 bg-white/2">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm uppercase tracking-widest text-brand-primary font-bold mb-4">Tech Stack</h2>
          <h3 className="text-4xl md:text-5xl font-black tracking-tight">Tools of the trade.</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.title] || Cpu;
            return (
              <motion.div
                key={skill._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.05)" }}
                className="glass p-6 rounded-2xl flex flex-col items-center gap-4 text-center group cursor-default transition-colors"
              >
                <div className="p-4 rounded-xl bg-brand-primary/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all">
                  <Icon size={32} />
                </div>
                <span className="font-bold text-lg">{skill.title}</span>
              </motion.div>
=======
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  SiNodedotjs,
  SiExpress,
  SiReact,
  SiNextdotjs,
  SiRedis,
  SiDocker,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiLangchain,
  SiReactquery,
  SiRedux,
  SiTensorflow,
  SiGraphql,
  SiSocketdotio, // Added for WebSockets representation
} from "react-icons/si";
import { Cpu, Network, Database, Brain, Terminal } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

import type { ComponentType } from "react";

// Map linking skill titles directly to icons
const iconMap: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  React: SiReact,
  "Next.js": SiNextdotjs,
  Redis: SiRedis,
  Docker: SiDocker,
  TypeScript: SiTypescript,
  TailwindCSS: SiTailwindcss,
  MongoDB: SiMongodb,
  Postgres: SiPostgresql,
  Prisma: SiPrisma,
  Tensorflow: SiTensorflow,
  LangChain: SiLangchain,
  ReactQuery: SiReactquery,
  Redux: SiRedux,
  GraphQL: SiGraphql,
  WebSockets: SiSocketdotio, // Mapped to Socket.io icon
};

// Organized architectural groups including new integrations
const CATEGORIES = [
  {
    name: "Core Architecture & Frontend",
    icon: LayoutIcon,
    match: ["React", "Next.js", "TypeScript", "TailwindCSS", "ReactQuery", "Redux"],
  },
  {
    name: "Backend & Realtime Systems",
    icon: Network,
    match: ["Node.js", "Express", "GraphQL", "WebSockets", "Docker", "Redis"],
  },
  {
    name: "Data Modeling & Databases",
    icon: Database,
    match: ["Postgres", "MongoDB", "Prisma", "SQL"],
  },
  {
    name: "Intelligence & Machine Learning",
    icon: Brain,
    match: ["Tensorflow", "LangChain", "Machine Learning", "Supervised Learning", "Unsupervised Learning"],
  },
];

function LayoutIcon({ size, className }: { size?: number; className?: string }) {
  return <SiReact size={size} className={className} />;
}

export default function Skills({ skills }: { skills: Array<{ _id: string; title: string }> }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    console.log("skills:",skills)
    const blocks = section.querySelectorAll("[data-skill-block]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        blocks,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [skills]);

  return (
    <section ref={sectionRef} id="skills" className="relative bg-black/20 py-32 text-white overflow-hidden">
      {/* Ambient glow accentuation */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-brand-primary/5 blur-[120px]" />

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-20 border-l-2 border-brand-primary/30 pl-6">
          <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-brand-primary">
            Capabilities
          </h2>
          <h3 className="text-4xl font-black tracking-tight sm:text-5xl bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent">
            Expertise & Core Stack
          </h3>
        </div>

        {/* Bento Blocks Arrangement */}
        <div className="space-y-8">
          {CATEGORIES.map((cat, index) => {
            // Find intersection between matching array definitions and incoming Sanity content
            const filteredSkills = skills.filter((s) => cat.match.includes(s.title));
            
            // Safe fallback ensuring UI elements display even if Sanity has not initialized them yet
            const itemsToRender = filteredSkills.length > 0 
              ? filteredSkills 
              : cat.match.map(title => ({ _id: title, title }));

            const CategoryIcon = cat.icon;

            return (
              <div
                key={index}
                data-skill-block
                className="group relative rounded-2xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6 justify-between">
                  {/* Category Layout Block Header */}
                  <div className="flex items-center gap-4 min-w-[280px]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-brand-primary border border-white/10 transition-transform group-hover:scale-110">
                      <CategoryIcon size={22} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg tracking-tight text-slate-100">{cat.name}</h4>
                      <p className="text-xs text-slate-400">Layer {index + 1}</p>
                    </div>
                  </div>

                  {/* Dynamic Technical Badges container */}
                  <div className="flex flex-wrap gap-2.5 flex-1 md:justify-end">
                    {itemsToRender.map((skill) => {
                      const Icon = iconMap[skill.title] || Terminal; // Fallback generic icon if match fails
                      return (
                        <div
                          key={skill._id}
                          className="flex items-center gap-2 rounded-xl bg-white/[0.03] border border-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 backdrop-blur-sm transition-all duration-200 hover:border-brand-primary/40 hover:text-white hover:bg-brand-primary/5"
                        >
                          <Icon size={16} className="text-slate-400 group-hover:text-brand-primary transition-colors" />
                          <span>{skill.title}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
>>>>>>> feature/skills-ui
            );
          })}
        </div>
      </div>
    </section>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> feature/skills-ui
