import { Metadata } from "next";
import { FadeIn } from "@/components/animations";

export const metadata: Metadata = {
  title: "Experience | Bima Bayu Sofana",
  description: "Professional experience of Bima Bayu Sofana.",
};

export default function ExperiencePage() {
  return (
    <FadeIn delay={0.1} className="container mx-auto max-w-4xl px-4 py-24 flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Experience</h1>
        <p className="text-zinc-400">My professional journey in software engineering and project management.</p>
      </div>

      <div className="relative border-l border-zinc-800 ml-3 pl-8 flex flex-col gap-12 mt-8 pb-8">
        
        {/* PT Buana Selaras Globalindo (Freelance) */}
        <div className="relative">
          <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-zinc-900 border-2 border-zinc-300 shadow-[0_0_10px_rgba(255,255,255,0.2)]"></div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-xl font-semibold text-zinc-100">Full Stack Developer (Freelance)</h3>
              <span className="font-mono text-xs text-zinc-300 bg-zinc-800/50 px-3 py-1.5 rounded-md border border-zinc-700/50">June 2026 - Present</span>
            </div>
            <h4 className="text-zinc-300 font-medium">PT Buana Selaras Globalindo</h4>
            <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
              Responsible for maintaining and enhancing existing enterprise web applications while developing management dashboards to support operational monitoring and business decision-making.
            </p>
            <div className="mt-3">
              <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 block">Key Responsibilities & Achievements</span>
              <ul className="flex flex-col gap-2 text-zinc-400 text-sm list-disc pl-4 marker:text-zinc-600">
                <li>Developed management dashboards that centralized operational and performance data into a single monitoring platform.</li>
                <li>Improved reporting efficiency by automating data aggregation and visualization processes.</li>
                <li>Analyze user requirements and implement new features based on stakeholder feedback.</li>
                <li>Design and optimize database queries, APIs, and reporting functionalities.</li>
                <li>Troubleshoot bugs and provide technical support for deployed production systems to ensure reliability.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* PT Buana Selaras Globalindo (Intern) */}
        <div className="relative">
          <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-zinc-900 border-2 border-zinc-700"></div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-xl font-semibold text-zinc-100">Full Stack Developer Intern</h3>
              <span className="font-mono text-sm text-zinc-500">September 2025 - January 2026</span>
            </div>
            <h4 className="text-zinc-300 font-medium">PT Buana Selaras Globalindo</h4>
            <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
              Responsible for the development and implementation of a web-based POS and inventory system to digitalize company operations using Laravel and React.js.
            </p>
            <div className="mt-3">
              <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 block">Key Responsibilities & Achievements</span>
              <ul className="flex flex-col gap-2 text-zinc-400 text-sm list-disc pl-4 marker:text-zinc-600">
                <li>Built an integrated inventory and purchasing system utilizing the FIFO (First-In-First-Out) method.</li>
                <li>Integrated a finance module for accurate transaction recording and cash flow reporting.</li>
                <li>Optimized administrative processes, resulting in a 60% increase in overall operational speed.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Worktracker - Solution Labs */}
        <div className="relative">
          <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-zinc-900 border-2 border-zinc-700"></div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-xl font-semibold text-zinc-100">Project Manager</h3>
              <span className="font-mono text-sm text-zinc-500">February 2025 - June 2025</span>
            </div>
            <h4 className="text-zinc-300 font-medium">Worktracker - Solution Labs</h4>
            <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
              Led the development of a digital attendance and Kanban-based task management application designed for remote (WFA/WFH) employees.
            </p>
            <div className="mt-3">
              <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 block">Key Responsibilities & Achievements</span>
              <ul className="flex flex-col gap-2 text-zinc-400 text-sm list-disc pl-4 marker:text-zinc-600">
                <li>Coordinated a development team of 5 members and monitored overall project progress.</li>
                <li>Analyzed system requirements to create comprehensive functional specifications, user flows, and technical documentation.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* PT Pitjarus Teknologi */}
        <div className="relative">
          <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-zinc-900 border-2 border-zinc-700"></div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-xl font-semibold text-zinc-100">Junior IT Business Development</h3>
              <span className="font-mono text-sm text-zinc-500">August 2024 - December 2024</span>
            </div>
            <h4 className="text-zinc-300 font-medium">PT Pitjarus Teknologi</h4>
            <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
              Managed enterprise-level client projects for multinational and state-owned companies while driving research in system architecture and user experience.
            </p>
            <div className="mt-3">
              <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 block">Key Responsibilities & Achievements</span>
              <ul className="flex flex-col gap-2 text-zinc-400 text-sm list-disc pl-4 marker:text-zinc-600">
                <li>Coordinated a cross-functional development team of 7 members.</li>
                <li>Optimized the system requirement analysis process, increasing efficiency by up to 50%.</li>
                <li>Conducted in-depth research and analysis on web system architectures, interfaces, and UI/UX design.</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </FadeIn>
  );
}
