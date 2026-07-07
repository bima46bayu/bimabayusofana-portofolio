import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import fs from "fs";
import path from "path";
import { FadeIn } from "@/components/animations";

export const metadata: Metadata = {
  title: "Projects | Bima Bayu Sofana",
  description: "Showcase of engineering projects and case studies.",
};

import { projectsData } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <FadeIn delay={0.1} className="container mx-auto max-w-5xl px-4 py-24 flex flex-col gap-12">
      <div className="flex flex-col gap-4 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Projects & Systems</h1>
        <p className="text-zinc-400">
          A collection of software engineering projects focusing on system architecture, operational automation, and data-driven solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {projectsData.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className={`group relative flex flex-col justify-between p-6 rounded-lg border bg-zinc-950 hover:bg-zinc-900 transition-colors ${
              project.priority ? "border-zinc-500" : "border-zinc-800"
            }`}
          >
            <div className="flex flex-col gap-4">
              <div className="w-full h-32 border border-zinc-800/50 bg-black/50 rounded flex items-center justify-center overflow-hidden mb-2 relative group-hover:border-zinc-600 transition-colors">
                {project.image && fs.existsSync(path.join(process.cwd(), "public", project.image)) ? (
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-20"></div>
                    <span className="text-zinc-500 font-mono text-xs z-10 font-medium px-4 text-center">Mockup: {project.title}</span>
                  </>
                )}
              </div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-white">{project.title}</h3>
                {project.slug === "dental-clinic-inventory" && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-zinc-800 text-zinc-300 border border-zinc-700 whitespace-nowrap shrink-0 mt-1">Final Project</span>
                )}
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">
                {project.overview}
              </p>
            </div>
            
            <div className="mt-6 flex items-center gap-2 flex-wrap">
              {project.tech.map((t) => (
                <span key={t} className="px-2 py-1 text-xs font-mono rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                  {t}
                </span>
              ))}
            </div>
            
            {project.priority && (
              <div className="absolute -top-3 -right-3">
                <span className="px-2 py-1 text-[10px] uppercase tracking-wider font-semibold bg-zinc-100 text-black rounded-full">
                  Featured
                </span>
              </div>
            )}
          </Link>
        ))}
      </div>
    </FadeIn>
  );
}
