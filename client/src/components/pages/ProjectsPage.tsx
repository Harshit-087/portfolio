"use client";

import { ExternalLink, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/client";
import { useGsapReveal } from "@/hooks/useGsapReveal";

interface Project {
  _id: string;
  title: string;
  description?: string;
  tags?: string[];
  githubUrl?: string;
  projectUrl?: string;
  mainImage?: unknown;
  imageUrl?: string;
}

export default function ProjectsPage({ projects }: { projects: Project[] }) {
  const ref = useGsapReveal<HTMLElement>([projects]);

  return (
    <section ref={ref} className="pb-24 pt-28">
      <div className="container mx-auto px-6">
        <div className="mb-16 flex flex-col items-end justify-between gap-6 md:flex-row">
          <div>
            <p
              data-reveal
              className="mb-4 text-sm font-bold uppercase tracking-widest text-brand-primary"
            >
              Portfolio
            </p>
            <h1
              data-reveal
              className="text-4xl font-black tracking-tight md:text-5xl lg:text-6xl"
            >
              Recent Projects
            </h1>
          </div>
          <p
            data-reveal
            className="max-w-md text-lg text-foreground/60"
          >
            A selection of my favorite works, ranging from social platforms to
            AI-powered developer tools.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project._id}
              data-reveal
              className="group relative overflow-hidden rounded-3xl border-white/5 glass-dark"
            >
              <div className="relative aspect-video overflow-hidden bg-white/5">
                {project.mainImage ? (
                  <Image
                    src={urlFor(project.mainImage).url()}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={
                      project.title === "Social Media Platform"
                        ? "/images/socialmedia.png"
                        : "/images/Devlog.png"
                    }
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                )}
                <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/20" />
              </div>

              <div className="p-8">
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-foreground/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="mb-3 text-2xl font-black transition-colors group-hover:text-brand-primary">
                  {project.title}
                </h2>
                <p className="mb-6 line-clamp-2 text-foreground/60">
                  {project.description}
                </p>

                <div className="flex items-center gap-4">
                  {project.githubUrl && (
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      data-barba-prevent
                      className="flex items-center gap-2 text-sm font-bold transition-colors hover:text-brand-primary"
                    >
                      <FaGithub size={18} /> Code
                    </Link>
                  )}
                  {project.projectUrl && (
                    <Link
                      href={project.projectUrl}
                      target="_blank"
                      data-barba-prevent
                      className="flex items-center gap-2 text-sm font-bold transition-colors hover:text-brand-primary"
                    >
                      <ExternalLink size={18} /> Live Demo
                    </Link>
                  )}
                </div>
              </div>

              <div className="absolute right-8 top-8 translate-x-4 -translate-y-4 rounded-full glass p-3 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight size={24} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
