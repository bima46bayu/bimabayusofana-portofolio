import { leadershipData } from "@/data/leadership";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PlayCircle } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import fs from "fs";
import path from "path";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = leadershipData.find((p) => p.slug === slug);
  if (!item) return { title: "Not Found" };
  return { title: `${item.organization} | Bima Bayu Sofana` };
}

export function generateStaticParams() {
  return leadershipData.map((item) => ({
    slug: item.slug,
  }));
}

export default async function LeadershipDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = leadershipData.find((p) => p.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-24 flex flex-col gap-12">
      
      {/* Hero Section */}
      <section className="flex flex-col gap-6">
        <Link href="/leadership" className="text-zinc-500 hover:text-zinc-300 font-mono text-sm inline-flex items-center gap-2 w-fit transition-colors">
          &larr; Back to Leadership
        </Link>
        <div className="flex flex-col gap-2 mt-4">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-100">{item.organization}</h1>
          <h2 className="text-xl text-zinc-400 font-medium">{item.title}</h2>
          <span className="font-mono text-sm text-zinc-500 mt-2">{item.year}</span>
        </div>
        
        {item.overview && (
          <p className="text-zinc-400 leading-relaxed text-lg mt-4 border-l-2 border-zinc-700 pl-4">
            {item.overview}
          </p>
        )}
      </section>

      {/* Primary Responsibilities */}
      {item.responsibilities && item.responsibilities.length > 0 && (
        <section className="flex flex-col gap-4">
          <h3 className="text-2xl font-bold text-zinc-100 border-b border-zinc-800 pb-2">Primary Responsibilities</h3>
          <ul className="flex flex-col gap-3 text-zinc-400 list-disc pl-5 marker:text-zinc-600 mt-2">
            {item.responsibilities.map((resp, i) => (
              <li key={i} className="leading-relaxed">{resp}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Sub Projects (Like KKN detailed projects) */}
      {item.subProjects && item.subProjects.length > 0 && (
        <section className="flex flex-col gap-8 mt-8">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-bold text-zinc-100 border-b border-zinc-800 pb-2">Key Initiatives & Programs</h3>
            <p className="text-zinc-500 text-sm mb-4">Detailed breakdown of specific programs executed during this period.</p>
          </div>

          <div className="flex flex-col gap-12">
            {item.subProjects.map((sub, idx) => (
              <div key={idx} className="flex flex-col gap-5 p-6 md:p-8 bg-zinc-950 border border-zinc-800 rounded-lg relative overflow-hidden group hover:border-zinc-700 transition-colors">
                
                {/* Header */}
                <div className="flex flex-col gap-2 relative z-10 border-b border-zinc-800/50 pb-4">
                  <h4 className="text-xl font-bold text-zinc-100">{sub.title}</h4>
                  <span className="text-sm font-mono text-zinc-400 bg-zinc-900 px-3 py-1 rounded w-fit border border-zinc-800">
                    Role: {sub.role}
                  </span>
                </div>

                {/* Body Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                  <div className="flex flex-col gap-6">
                    {sub.overview && (
                      <div className="flex flex-col gap-2">
                        <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Overview</span>
                        <p className="text-sm text-zinc-300 leading-relaxed">{sub.overview}</p>
                      </div>
                    )}
                    
                    {sub.tujuan && sub.tujuan.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Objectives</span>
                        <ul className="text-sm text-zinc-400 list-disc pl-4 marker:text-zinc-700 flex flex-col gap-1">
                          {sub.tujuan.map((t, i) => <li key={i}>{t}</li>)}
                        </ul>
                      </div>
                    )}

                    {sub.dampak && sub.dampak.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Impact</span>
                        <ul className="text-sm text-zinc-400 list-disc pl-4 marker:text-zinc-700 flex flex-col gap-1">
                          {sub.dampak.map((d, i) => <li key={i}>{d}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-6">
                    {sub.fitur && sub.fitur.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Key Features</span>
                        <div className="flex flex-wrap gap-2">
                          {sub.fitur.map((f, i) => (
                            <span key={i} className="text-xs font-medium text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">{f}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {sub.materi && sub.materi.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Training Material</span>
                        <div className="flex flex-wrap gap-2">
                          {sub.materi.map((m, i) => (
                            <span key={i} className="text-xs font-medium text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">{m}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {sub.teknologi && sub.teknologi.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Tech Stack</span>
                        <div className="flex flex-wrap gap-2">
                          {sub.teknologi.map((t, i) => (
                            <span key={i} className="text-xs font-mono text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">{t}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Documentation / External Links */}
      {item.documentation && item.documentation.length > 0 && (
        <section className="flex flex-col gap-4 mt-8">
          <h3 className="text-2xl font-bold text-zinc-100 border-b border-zinc-800 pb-2">Event Documentation</h3>
          <div className="flex flex-col gap-3 mt-4">
            {item.documentation.map((doc, i) => (
              <a 
                key={i}
                href={doc.url} 
                target="_blank" 
                rel="noreferrer" 
                className="group flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-lg hover:border-zinc-600 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <PlayCircle size={18} className="text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                  <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">{doc.name}</span>
                </div>
                <span className="text-xs font-mono text-zinc-500 group-hover:text-zinc-300">Watch &rarr;</span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Photo Gallery */}
      {item.photos && item.photos.length > 0 && (
        <section className="flex flex-col gap-4 mt-8">
          <h3 className="text-2xl font-bold text-zinc-100 border-b border-zinc-800 pb-2">Photo Gallery</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {item.photos.map((photo, i) => (
              <div key={i} className="w-full aspect-video border border-zinc-800 rounded-lg overflow-hidden bg-zinc-950 flex flex-col relative group">
                {fs.existsSync(path.join(process.cwd(), "public", photo)) ? (
                  <Image 
                    src={photo} 
                    alt={`${item.organization} Documentation ${i + 1}`} 
                    fill 
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-600 font-mono text-sm p-4 text-center">
                      <span className="mb-2 font-semibold text-zinc-400">Mockup Photo {i + 1}</span>
                      <span className="text-xs text-zinc-700">Save image as: public{photo}</span>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
