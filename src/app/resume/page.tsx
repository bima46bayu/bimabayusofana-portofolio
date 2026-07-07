import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume | Bima Bayu Sofana",
  description: "Professional resume and CV.",
};

export default function ResumePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-24 flex flex-col gap-12">
      <div className="flex flex-col md:flex-row gap-6 justify-between md:items-end border-b border-zinc-800 pb-8">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Resume</h1>
          <p className="text-zinc-400 max-w-xl">
            A comprehensive overview of my professional experience, education, and technical skills.
          </p>
        </div>
        <a 
          href="https://drive.google.com/file/d/1qr-kwsqcy2VCDD_ZmiF6wa3vSSGuzy1V/view?usp=sharing" 
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-zinc-100 text-zinc-900 font-medium text-sm rounded-md hover:bg-white transition-colors whitespace-nowrap"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Download PDF
        </a>
      </div>

      <div className="flex flex-col gap-16">
        
        {/* Education */}
        <section className="flex flex-col gap-6">
          <h2 className="text-xl font-bold text-zinc-100 font-mono flex items-center gap-2">
            <span className="text-zinc-600">01.</span> Education
          </h2>
          <div className="flex flex-col gap-1 border-l border-zinc-800 pl-4 ml-1">
            <div className="flex justify-between items-start flex-wrap gap-2">
              <h3 className="text-lg font-semibold text-zinc-200">Universitas Gadjah Mada</h3>
              <span className="text-zinc-500 font-mono text-sm">2022 - Present</span>
            </div>
            <p className="text-zinc-400">Bachelor Applied Degree in Software Engineering Technology</p>
            <p className="text-zinc-500 text-sm mt-1">GPA: 3.71 / 4.00</p>
          </div>
        </section>

        {/* Skills */}
        <section className="flex flex-col gap-6">
          <h2 className="text-xl font-bold text-zinc-100 font-mono flex items-center gap-2">
            <span className="text-zinc-600">02.</span> Technical Skills
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">Languages</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">PHP, JavaScript, TypeScript, Python, SQL, Java, Kotlin</p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">Frameworks</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Laravel, React.js, Next.js, Flask, Streamlit, REST API, YOLO</p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">Data & DB</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">MySQL, PostgreSQL, ETL Pipelines, Looker Studio, Tableau</p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">Tools & Others</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Git, Postman, Figma, Android Studio, System Analysis, UI/UX Design, Project Management</p>
            </div>
          </div>
        </section>

        {/* For Experience & Projects, we direct them to the respective pages to avoid duplicating large content blocks on the resume page itself, but we can also list them briefly. */}
        <section className="flex flex-col gap-6">
          <h2 className="text-xl font-bold text-zinc-100 font-mono flex items-center gap-2">
            <span className="text-zinc-600">03.</span> Experience
          </h2>
          <div className="text-zinc-400 text-sm p-4 border border-zinc-800 rounded-md bg-zinc-900/30 flex justify-between items-center">
            <span>Detailed experience history is available on the Experience page.</span>
            <a href="/experience" className="text-zinc-100 hover:underline">View Experience &rarr;</a>
          </div>
        </section>

      </div>
    </div>
  );
}
