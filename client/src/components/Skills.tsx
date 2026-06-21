"use client";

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
            );
          })}
        </div>
      </div>
    </section>
  );
}
