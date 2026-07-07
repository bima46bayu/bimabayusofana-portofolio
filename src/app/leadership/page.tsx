import { Metadata } from "next";
import Link from "next/link";
import { leadershipData } from "@/data/leadership";
import { FadeIn } from "@/components/animations";

export const metadata: Metadata = {
  title: "Leadership | Bima Bayu Sofana",
  description: "Leadership roles and community involvement.",
};

export default function LeadershipPage() {
  return (
    <FadeIn delay={0.1} className="container mx-auto max-w-4xl px-4 py-24 flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Leadership</h1>
        <p className="text-zinc-400">Organizational experience, community development, and event management.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        {leadershipData.map((item) => (
          <Link
            href={`/leadership/${item.slug}`}
            key={item.slug}
            className="flex flex-col justify-between gap-6 p-8 border border-zinc-800 rounded-lg bg-zinc-950 hover:bg-zinc-900 transition-colors relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12h20"/></svg>
            </div>
            
            <div className="flex flex-col gap-1 z-10">
              <h3 className="text-xl font-bold text-zinc-100 group-hover:text-white">{item.title}</h3>
              <h4 className="text-zinc-400">{item.organization}</h4>
              <span className="text-sm font-mono text-zinc-500 mt-2">{item.year}</span>
            </div>
            
            <div className="z-10 mt-auto flex items-center justify-between">
              <span className="text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors">View Details &rarr;</span>
            </div>
          </Link>
        ))}

        {/* Other Activities (Static for now if needed, or we can just leave it to the map) */}
        <div className="flex flex-col gap-4 p-8 border border-zinc-800 rounded-lg bg-zinc-950 md:col-span-2">
          <h3 className="text-lg font-bold text-zinc-100">Additional Activities</h3>
          <div className="flex flex-wrap gap-4 mt-2">
            <span className="px-4 py-2 border border-zinc-800 rounded-md text-sm text-zinc-300 bg-zinc-900/50">Community Development Programs</span>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
