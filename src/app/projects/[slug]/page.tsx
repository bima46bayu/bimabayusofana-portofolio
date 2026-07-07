import { projectsData } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { ImageLightbox } from "@/components/image-lightbox";
import fs from "fs";
import path from "path";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return { title: `${project.title} | Bima Bayu Sofana` };
}

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-24 flex flex-col gap-16">
      
      {/* Hero Section */}
      <section className="flex flex-col gap-6">
        <Link href="/projects" className="text-zinc-500 hover:text-zinc-300 font-mono text-sm inline-flex items-center gap-2 w-fit transition-colors">
          &larr; Back to Projects
        </Link>
        <div className="flex flex-col gap-2 mt-4">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-100">{project.title}</h1>
          <p className="text-xl text-zinc-400">{project.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {project.tech.map((t) => (
            <span key={t} className="px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm font-mono rounded-md">
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Visual Mockup */}
      <section className="w-full aspect-video border border-zinc-800 rounded-lg overflow-hidden bg-zinc-950 flex flex-col relative group">
        {project.demoLink && project.demoLink !== "#" && !project.demoLink.includes("drive.google.com") ? (
          <iframe 
            src={project.demoLink} 
            className="w-full h-full border-none opacity-80 group-hover:opacity-100 transition-opacity"
            title={`${project.title} Live Preview`}
            sandbox="allow-scripts allow-same-origin"
          />
        ) : project.image && fs.existsSync(path.join(process.cwd(), "public", project.image)) ? (
          <ImageLightbox src={project.image} alt={project.title}>
            <div className="absolute inset-0 cursor-pointer">
              <Image 
                src={project.image} 
                alt={project.title} 
                fill 
                className="object-contain opacity-90 group-hover:opacity-100 transition-opacity p-2" 
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-900/90 text-zinc-300 font-mono text-xs px-3 py-1.5 rounded-md border border-zinc-700 backdrop-blur-sm translate-y-4 group-hover:translate-y-0 duration-300">
                  CLICK TO VIEW
                </span>
              </div>
            </div>
          </ImageLightbox>
        ) : (
          <>
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-600 font-mono text-sm p-4 text-center">
              <span className="mb-2 font-semibold text-lg text-zinc-400">Mockup: {project.title}</span>
              <span className="text-xs text-zinc-700">Save your image as: public{project.image}</span>
            </div>
          </>
        )}
      </section>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2 flex flex-col gap-12">
          
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-zinc-100 border-b border-zinc-800 pb-2">Overview</h2>
            <p className="text-zinc-400 leading-relaxed">{project.overview}</p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-zinc-100 border-b border-zinc-800 pb-2">Problem</h2>
            <p className="text-zinc-400 leading-relaxed">{project.problem}</p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-zinc-100 border-b border-zinc-800 pb-2">Solution & Architecture</h2>
            <p className="text-zinc-400 leading-relaxed">{project.solution}</p>
            <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-md mt-2">
              <p className="text-zinc-400 text-sm font-mono leading-relaxed">{project.architecture}</p>
            </div>
          </section>

        </div>

        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-zinc-100">Key Features</h3>
            <ul className="flex flex-col gap-2 text-zinc-400 text-sm list-disc pl-4 marker:text-zinc-600">
              {project.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-zinc-100">Links</h3>
            <div className="flex flex-col gap-3">
              {project.demoLink && project.demoLink !== "#" && (
                <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-900 font-medium text-sm rounded-md hover:bg-white transition-colors">
                  View Live Demo
                </a>
              )}
              {/* @ts-ignore - demoLink2 is optional */}
              {project.demoLink2 && project.demoLink2 !== "#" && (
                <a href={project.demoLink2} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-900 font-medium text-sm rounded-md hover:bg-white transition-colors">
                  View Second Demo
                </a>
              )}
              {project.githubLink !== "#" && (
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-zinc-900 text-zinc-100 border border-zinc-800 font-medium text-sm rounded-md hover:bg-zinc-800 transition-colors">
                  View GitHub
                </a>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Gallery Section */}
      {/* @ts-ignore - gallery might be undefined */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="flex flex-col gap-6 mt-8">
          <h2 className="text-2xl font-bold text-zinc-100 border-b border-zinc-800 pb-2">Documentation & Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {/* @ts-ignore */}
            {project.gallery.map((imgSrc, idx) => (
              <ImageLightbox key={idx} src={imgSrc} alt={`${project.title} screenshot ${idx + 1}`}>
                <div className="w-full aspect-video relative border border-zinc-800 rounded-lg overflow-hidden bg-zinc-950 group cursor-pointer hover:border-zinc-500 transition-colors shadow-lg">
                  <Image 
                    src={imgSrc} 
                    alt={`${project.title} screenshot ${idx + 1}`} 
                    fill 
                    className="object-cover opacity-70 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-500" 
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                    <span className="bg-black/80 text-white font-mono tracking-wider text-xs px-3 py-1 rounded backdrop-blur-sm border border-zinc-600 shadow-xl">VIEW</span>
                  </div>
                </div>
              </ImageLightbox>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
