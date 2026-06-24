"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/sanity/client";


export default function Projects({ projects }: { projects: any[] }) {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-brand-primary font-bold mb-4">Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tight">Recent Projects</h3>
          </div>
          <p className="max-w-md text-foreground/60 text-lg">
            A selection of my favorite works, ranging from social platforms to AI-powered developer tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative overflow-hidden rounded-3xl glass-dark border-white/5"
            >
              {/* Image / Visual */}
              <div className="aspect-video relative overflow-hidden bg-white/5">
                {project.mainImage ? (
                  <Image
                    src={urlFor(project.mainImage).url()}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <Image
                    src={project.title === "Social Media Platform" ? "/images/socialmedia.png" : "/images/Devlog.png"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags?.map((tag: string) => (
                    <span key={tag} className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 text-foreground/70">
                      {tag}
                    </span>
                  ))}
                </div>
                <h4 className="text-2xl font-black mb-3 group-hover:text-brand-primary transition-colors">
                  {project.title}
                </h4>
                <p className="text-foreground/60 mb-6 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex items-center gap-4">
                  {project.githubUrl && (
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      className="flex items-center gap-2 text-sm font-bold hover:text-brand-primary transition-colors"
                    >
                      <FaGithub size={18} /> Code
                    </Link>
                  )}
                  {project.projectUrl && (
                    <Link
                      href={project.projectUrl}
                      target="_blank"
                      className="flex items-center gap-2 text-sm font-bold hover:text-brand-primary transition-colors"
                    >
                      <ExternalLink size={18} /> Live Demo
                    </Link>
                  )}
                </div>
              </div>

              {/* Hover Arrow */}
              <div className="absolute top-8 right-8 p-3 rounded-full glass opacity-0 translate-x-4 -translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300">
                <ArrowUpRight size={24} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
