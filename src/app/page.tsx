import { Terminal, Settings, LayoutTemplate, Database, Briefcase, GraduationCap, Users, FolderKanban, ChevronRight, Braces, PenTool, BrainCircuit, Award } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub, FaInstagram, FaJava } from "react-icons/fa";
import {
  SiPhp, SiJavascript, SiTypescript, SiPython, SiKotlin,
  SiLaravel, SiReact, SiNextdotjs, SiFlask, SiStreamlit,
  SiMysql, SiPostgresql, SiLooker, SiGit, SiPostman, SiFigma,
  SiAndroidstudio, SiSelenium, SiNotion, SiTrello
} from "react-icons/si";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { ImageLightbox } from "@/components/image-lightbox";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden border-b border-zinc-900 pt-32 pb-24 px-4">
        {/* Dotted Grid Background */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-[size:24px_24px] bg-repeat opacity-50 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        
        <FadeIn delay={0.1} className="container mx-auto max-w-5xl relative z-10 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-medium text-zinc-300">Available for Opportunities</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-100">
              Bima Bayu Sofana
            </h1>
            <h2 className="text-xl md:text-2xl text-zinc-400 font-medium">
              Fresh Graduate in Software Engineering Technology
            </h2>
            <div className="flex flex-wrap gap-2 text-zinc-400 font-mono text-sm mt-2">
              <span className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 flex items-center gap-2">
                <Terminal size={14} /> Full Stack Developer
              </span>
              <span className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 flex items-center gap-2">
                <Settings size={14} /> System Analyst
              </span>
              <span className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 flex items-center gap-2">
                <LayoutTemplate size={14} /> Project Manager
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-l-2 border-zinc-800 pl-6 mt-4">
            <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl">
              Fresh Graduate of Software Engineering Technology from Universitas Gadjah Mada.
              Passionate about building scalable business systems, digital products, and impactful technology solutions.
            </p>
            <p className="text-zinc-500 text-base leading-relaxed max-w-2xl">
              Experienced in web-based system development, requirement gathering, and team coordination across retail, HRIS, healthcare, and AI domains. Focused on delivering real-world operational efficiency through code and solid architecture.
            </p>
          </div>

          <div className="flex items-center gap-4 mt-6">
            <a href="/experience" className="px-5 py-2.5 bg-zinc-100 text-zinc-900 font-semibold text-sm rounded-md hover:bg-white transition-colors">
              View Experience
            </a>
            <a href="/projects" className="px-5 py-2.5 bg-zinc-900 text-zinc-100 border border-zinc-800 font-medium text-sm rounded-md hover:bg-zinc-800 transition-colors">
              Explore Projects
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-4 text-zinc-400">
            <a href="mailto:bima46bayu25@gmail.com" title="Email" className="p-2 bg-zinc-900 border border-zinc-800 rounded-md hover:text-white hover:border-zinc-700 transition-all">
              <FaEnvelope size={18} />
            </a>
            <a href="https://wa.me/6281949610888" target="_blank" rel="noreferrer" title="WhatsApp" className="p-2 bg-zinc-900 border border-zinc-800 rounded-md hover:text-white hover:border-zinc-700 transition-all">
              <FaWhatsapp size={18} />
            </a>
            <a href="https://www.linkedin.com/in/bima-bayu-sofana/" target="_blank" rel="noreferrer" title="LinkedIn" className="p-2 bg-zinc-900 border border-zinc-800 rounded-md hover:text-white hover:border-zinc-700 transition-all">
              <FaLinkedin size={18} />
            </a>
            <a href="https://github.com/bima46bayu" target="_blank" rel="noreferrer" title="GitHub" className="p-2 bg-zinc-900 border border-zinc-800 rounded-md hover:text-white hover:border-zinc-700 transition-all">
              <FaGithub size={18} />
            </a>
            <a href="https://instagram.com/bimaaa_46" target="_blank" rel="noreferrer" title="Instagram" className="p-2 bg-zinc-900 border border-zinc-800 rounded-md hover:text-white hover:border-zinc-700 transition-all">
              <FaInstagram size={18} />
            </a>
          </div>
        </FadeIn>
      </section>

      <div className="container mx-auto max-w-5xl px-4 py-24 flex flex-col gap-32">

        {/* 2. EDUCATION (PRIORITY) */}
        <FadeIn delay={0.1}>
          <div className="flex flex-col md:flex-row items-stretch border border-zinc-800 rounded-xl overflow-hidden bg-zinc-950/50 group">
            <div className="w-full md:w-1/3 relative border-b md:border-b-0 md:border-r border-zinc-800 overflow-hidden flex flex-col bg-zinc-950/80 min-h-[300px]">
              {/* Background Full Image */}
              <div className="absolute inset-0 w-full h-full">
                {/* Save your banner image as 'banner-ugm.jpg' in public/images */}
                <Image
                  src="/images/banner-ugm.jpg"
                  alt="UGM Campus"
                  fill
                  className="object-cover opacity-80"
                />
                {/* Dark gradient overlay covering the bottom to make text readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/10"></div>
              </div>

              {/* Content Overlay */}
              <div className="p-8 flex flex-col h-full justify-between relative z-10">
                <div className="w-28 h-28 bg-white rounded-2xl p-2 flex items-center justify-center shrink-0 shadow-2xl border-4 border-zinc-950 transition-transform duration-500 group-hover:scale-105">
                  {/* Save your logo as 'logo-ugm.png' in public/images */}
                  <Image src="/images/logo-ugm.png" alt="UGM Logo" width={128} height={128} className="object-contain" />
                </div>
                <div className="mt-16 flex flex-col gap-1">
                  <span className="text-sm font-mono text-zinc-300 drop-shadow-md">2022 — Present</span>
                  <span className="text-xs font-semibold text-zinc-200 uppercase tracking-widest mt-2 flex items-center gap-2 drop-shadow-md">
                    GPA <span className="bg-zinc-900/80 backdrop-blur-sm text-white px-2 py-0.5 rounded border border-zinc-700">3.71 / 4.00</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3 p-8 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white">Universitas Gadjah Mada</h2>
              <h3 className="text-lg text-zinc-400 mt-2">Bachelor Applied Degree in Software Engineering Technology</h3>
              <ImageLightbox src="/images/scholarship.png" alt="Hana Bank Scholarship (Full Photo)">
                <div className="mt-6 border border-zinc-800 bg-zinc-950 rounded-lg overflow-hidden relative group min-h-[140px] flex items-center hover:border-zinc-700 transition-all shadow-lg">
                  {/* Background Image */}
                  <div className="absolute inset-0 w-full h-full">
                    <Image
                      src="/images/scholarship.png"
                      alt="Hana Bank Scholarship"
                      fill
                      className="object-cover object-[center_25%] opacity-30 group-hover:opacity-50 transition-all duration-700 group-hover:scale-[1.02]"
                    />
                    {/* Dark gradient overlay to ensure text readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/60 to-zinc-950/20"></div>
                  </div>

                  {/* Content Overlay */}
                  <div className="relative z-10 p-6 flex gap-4 items-start w-full">
                    <div className="bg-zinc-800 p-2 rounded-md text-zinc-300 border border-zinc-700 shrink-0 shadow-lg group-hover:bg-zinc-700 group-hover:text-white transition-colors">
                      <Award size={16} />
                    </div>
                    <div>
                      <h4 className="text-zinc-100 font-bold text-sm text-shadow-sm flex items-center gap-3">
                        Hana Bank Scholarship Awardee (2024-2025)
                        <span className="text-[10px] font-mono font-medium text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-wider">CLICK TO VIEW</span>
                      </h4>
                      <p className="text-xs text-zinc-300 mt-1 leading-relaxed max-w-xl text-shadow-sm">
                        A highly selective scholarship awarded exclusively to top IT students across UGM's DTEDI, DTETI, and DIKE departments.
                      </p>
                    </div>
                  </div>
                </div>
              </ImageLightbox>

              <ul className="mt-6 flex flex-col gap-2 text-sm text-zinc-400 list-disc pl-4 marker:text-zinc-700">
                <li>Final Year Student specializing in Software Development, System Analysis, and Digital Product Development.</li>
                <li>Vice Chairman of KOMATIK UGM (Led 100+ members).</li>
                <li>Led Digital Village Transformation via KKN Community Development Program.</li>
              </ul>
            </div>
          </div>
        </FadeIn>

        {/* 3. QUICK STATS */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800 border border-zinc-800 rounded-xl overflow-hidden">
          <StaggerItem className="bg-zinc-950 p-8 flex flex-col gap-2 justify-center text-center hover:bg-zinc-900/50 transition-colors">
            <span className="text-4xl font-bold text-white">3+</span>
            <span className="text-xs text-zinc-500 uppercase tracking-widest">Professional Roles</span>
          </StaggerItem>
          <StaggerItem className="bg-zinc-950 p-8 flex flex-col gap-2 justify-center text-center hover:bg-zinc-900/50 transition-colors">
            <span className="text-4xl font-bold text-white">8+</span>
            <span className="text-xs text-zinc-500 uppercase tracking-widest">Projects Delivered</span>
          </StaggerItem>
          <StaggerItem className="bg-zinc-950 p-8 flex flex-col gap-2 justify-center text-center hover:bg-zinc-900/50 transition-colors">
            <span className="text-4xl font-bold text-white">100+</span>
            <span className="text-xs text-zinc-500 uppercase tracking-widest">Members Led</span>
          </StaggerItem>
          <StaggerItem className="bg-zinc-950 p-8 flex flex-col gap-2 justify-center text-center hover:bg-zinc-900/50 transition-colors">
            <span className="text-4xl font-bold text-white">4</span>
            <span className="text-xs text-zinc-500 uppercase tracking-widest">Organizations</span>
          </StaggerItem>
        </StaggerContainer>

        {/* 4. FEATURED EXPERIENCE */}
        <section className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold text-white">Professional Experience</h2>
            <p className="text-zinc-400">Professional experiences across software engineering, business analysis, and project management.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Experience Card 1 */}
            <div className="flex flex-col gap-6 p-8 border border-zinc-800 rounded-xl bg-zinc-950/50 hover:border-zinc-600 transition-colors">
              <div className="flex flex-col gap-1 border-b border-zinc-800/50 pb-4">
                <h3 className="text-lg font-bold text-white">PT Pitjarus Teknologi</h3>
                <h4 className="text-sm text-zinc-400">Junior IT Business Development</h4>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-zinc-500 list-disc pl-4 marker:text-zinc-700">
                <li>Requirement Gathering</li>
                <li>Business Analysis</li>
                <li>Documentation</li>
                <li>Project Coordination</li>
              </ul>
            </div>

            {/* Experience Card 2 */}
            <div className="flex flex-col gap-6 p-8 border border-zinc-800 rounded-xl bg-zinc-950/50 hover:border-zinc-600 transition-colors">
              <div className="flex flex-col gap-1 border-b border-zinc-800/50 pb-4">
                <h3 className="text-lg font-bold text-white">PT Buana Selaras Globalindo</h3>
                <h4 className="text-sm text-zinc-400">Full Stack Developer (Freelance)</h4>
                <span className="text-xs font-mono text-zinc-600 mt-1">2026 - Present</span>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-zinc-500 list-disc pl-4 marker:text-zinc-700">
                <li>Management Dashboard Development</li>
                <li>System Maintenance</li>
                <li>Feature Enhancement</li>
                <li>Reporting System Development</li>
              </ul>
            </div>

            {/* Experience Card 3 */}
            <div className="flex flex-col gap-6 p-8 border border-zinc-800 rounded-xl bg-zinc-950/50 hover:border-zinc-600 transition-colors">
              <div className="flex flex-col gap-1 border-b border-zinc-800/50 pb-4">
                <h3 className="text-lg font-bold text-white">Worktracker – Solution Labs</h3>
                <h4 className="text-sm text-zinc-400">Project Manager</h4>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-zinc-500 list-disc pl-4 marker:text-zinc-700">
                <li>Product Planning</li>
                <li>Team Coordination</li>
                <li>Delivery Management</li>
              </ul>
            </div>
          </div>

          <Link href="/experience" className="inline-flex items-center gap-2 text-sm font-medium text-white bg-zinc-900 border border-zinc-800 rounded-lg px-6 py-3 w-fit hover:bg-white hover:text-black hover:border-white transition-all">
            View Full Experience <ChevronRight size={16} />
          </Link>
        </section>

        {/* 5. FEATURED PROJECTS */}
        <section className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold text-white">Selected Projects</h2>
            <p className="text-zinc-400">Projects that demonstrate technical execution, business understanding, and problem-solving capabilities.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Project 1 */}
            <div className="flex flex-col border border-zinc-800 rounded-xl bg-zinc-950/50 overflow-hidden group hover:border-zinc-600 transition-colors">
              <div className="w-full h-32 bg-zinc-900 border-b border-zinc-800 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-[size:24px_24px] bg-repeat opacity-20 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
                {/* Save image as 'inventory.png' in public/images */}
                <Image src="/images/inventory.png" alt="Inventory Project" fill className="object-cover opacity-70 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col gap-4 p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-white">Inventory Management & Automation</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-zinc-800 text-zinc-300 border border-zinc-700">Final Project</span>
                  </div>
                  <h4 className="text-xs text-zinc-500 mt-1">Dental Clinic Inventory Platform</h4>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="text-xs font-medium px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">FIFO</span>
                  <span className="text-xs font-medium px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">BOM</span>
                  <span className="text-xs font-medium px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Predictive Alert</span>
                  <span className="text-xs font-medium px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Automation</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="flex flex-col border border-zinc-800 rounded-xl bg-zinc-950/50 overflow-hidden group hover:border-zinc-600 transition-colors">
              <div className="w-full h-32 bg-zinc-900 border-b border-zinc-800 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-[size:24px_24px] bg-repeat opacity-20 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
                {/* Save image as 'pos.png' in public/images */}
                <Image src="/images/pos.png" alt="POS Project" fill className="object-cover opacity-70 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col gap-4 p-6">
                <div>
                  <h3 className="text-lg font-bold text-white">POS & Inventory System</h3>
                  <h4 className="text-xs text-zinc-500 mt-1">Business Operations Platform</h4>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="text-xs font-medium px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Sales</span>
                  <span className="text-xs font-medium px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Purchasing</span>
                  <span className="text-xs font-medium px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Inventory</span>
                  <span className="text-xs font-medium px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Finance</span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="flex flex-col border border-zinc-800 rounded-xl bg-zinc-950/50 overflow-hidden group hover:border-zinc-600 transition-colors">
              <div className="w-full h-32 bg-zinc-900 border-b border-zinc-800 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-[size:24px_24px] bg-repeat opacity-20 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
                {/* Save image as 'kkn.png' in public/images */}
                <Image src="/images/kkn.png" alt="Digital Village Project" fill className="object-cover opacity-70 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col gap-4 p-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Digital Village Platform</h3>
                  <h4 className="text-xs text-zinc-500 mt-1">Community Digital Transformation</h4>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="text-xs font-medium px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">CMS</span>
                  <span className="text-xs font-medium px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Public Information</span>
                  <span className="text-xs font-medium px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Village Profile</span>
                </div>
              </div>
            </div>
          </div>

          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-white bg-zinc-900 border border-zinc-800 rounded-lg px-6 py-3 w-fit hover:bg-white hover:text-black hover:border-white transition-all">
            View All Projects <ChevronRight size={16} />
          </Link>
        </section>

        {/* 6. LEADERSHIP */}
        <section className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold text-white">Leadership & Organizations</h2>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-2/3 p-8 border border-zinc-800 rounded-xl bg-zinc-950/50">
              <div className="flex flex-col gap-1 pb-6 border-b border-zinc-800/50">
                <h3 className="text-2xl font-bold text-white">Vice Chairman</h3>
                <h4 className="text-lg text-zinc-400">KOMATIK UGM</h4>
              </div>
              <ul className="flex flex-col gap-3 mt-6 text-zinc-400 list-disc pl-5 marker:text-zinc-700">
                <li>Managed 100+ members across divisions.</li>
                <li>Coordinated technical divisions and organized workshops and seminars.</li>
                <li>Supported competition preparation programs.</li>
              </ul>
            </div>

            <div className="w-full md:w-1/3 flex flex-col gap-4">
              <div className="p-6 border border-zinc-800 rounded-xl bg-zinc-950/50">
                <h4 className="font-bold text-white">Additional Leadership</h4>
                <ul className="flex flex-col gap-2 mt-4 text-sm text-zinc-400">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span> KKN UGM</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span> Gelanggang Expo UGM</li>
                </ul>
              </div>
              <Link href="/leadership" className="mt-auto inline-flex items-center justify-center gap-2 text-sm font-medium text-white bg-zinc-900 border border-zinc-800 rounded-lg px-6 py-4 hover:bg-zinc-800 transition-all">
                View Leadership <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* 7. TECHNICAL SKILLS (DETAILED) */}
        <section className="flex flex-col gap-8">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-zinc-700"></span>
            Technical Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Languages */}
            <div className="flex flex-col gap-4 p-5 border border-zinc-800 rounded-lg bg-zinc-950/50 hover:border-zinc-700 transition-colors">
              <div className="flex items-center gap-2 text-zinc-300">
                <Braces size={16} className="text-zinc-500" />
                <h3 className="text-sm font-semibold uppercase tracking-wider">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiPhp size={14} /> PHP</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiJavascript size={14} /> JavaScript</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiTypescript size={14} /> TypeScript</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiPython size={14} /> Python</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><Database size={14} /> SQL</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><FaJava size={14} /> Java</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiKotlin size={14} /> Kotlin</span>
              </div>
            </div>

            {/* Frameworks */}
            <div className="flex flex-col gap-4 p-5 border border-zinc-800 rounded-lg bg-zinc-950/50 hover:border-zinc-700 transition-colors">
              <div className="flex items-center gap-2 text-zinc-300">
                <LayoutTemplate size={16} className="text-zinc-500" />
                <h3 className="text-sm font-semibold uppercase tracking-wider">Frameworks</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiLaravel size={14} /> Laravel</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiReact size={14} /> React.js</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiNextdotjs size={14} /> Next.js</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiFlask size={14} /> Flask</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiStreamlit size={14} /> Streamlit</span>
              </div>
            </div>

            {/* Data & AI */}
            <div className="flex flex-col gap-4 p-5 border border-zinc-800 rounded-lg bg-zinc-950/50 hover:border-zinc-700 transition-colors">
              <div className="flex items-center gap-2 text-zinc-300">
                <Database size={16} className="text-zinc-500" />
                <h3 className="text-sm font-semibold uppercase tracking-wider">Data & AI</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiMysql size={14} /> MySQL</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiPostgresql size={14} /> PostgreSQL</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiPython size={14} /> YOLO</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><Terminal size={14} /> Computer Vision</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiLooker size={14} /> Looker Studio</span>
              </div>
            </div>

            {/* Tools */}
            <div className="flex flex-col gap-4 p-5 border border-zinc-800 rounded-lg bg-zinc-950/50 hover:border-zinc-700 transition-colors">
              <div className="flex items-center gap-2 text-zinc-300">
                <PenTool size={16} className="text-zinc-500" />
                <h3 className="text-sm font-semibold uppercase tracking-wider">Tools</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiGit size={14} /> Git</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiPostman size={14} /> Postman</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiFigma size={14} /> Figma</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiAndroidstudio size={14} /> Android Studio</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiSelenium size={14} /> Selenium</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiNotion size={14} /> Notion</span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"><SiTrello size={14} /> Trello</span>
              </div>
            </div>

            {/* Soft Skills */}
            <div className="flex flex-col gap-4 p-5 border border-zinc-800 rounded-lg bg-zinc-950/50 hover:border-zinc-700 transition-colors md:col-span-2">
              <div className="flex items-center gap-2 text-zinc-300">
                <BrainCircuit size={16} className="text-zinc-500" />
                <h3 className="text-sm font-semibold uppercase tracking-wider">Soft Skills & Competencies</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm font-medium text-zinc-300">Team Communication & Collaboration</span>
                <span className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm font-medium text-zinc-300">Analytical & Problem Solving</span>
                <span className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm font-medium text-zinc-300">Product Development Creativity</span>
                <span className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm font-medium text-zinc-300">Project Management</span>
                <span className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm font-medium text-zinc-300">Strategic Decision Making</span>
              </div>
            </div>

          </div>
        </section>

        {/* 8. CONTACT CTA */}
        <section className="flex flex-col items-center text-center gap-8 py-16 border-t border-zinc-900 mt-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Let's Build Something Impactful</h2>
          <p className="text-zinc-400 max-w-2xl text-lg">
            Open for Software Engineering, System Analysis, Technology Consulting, and Graduate Program opportunities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto mt-4">
            <a href="mailto:bima46bayu25@gmail.com" className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-zinc-200 transition-colors w-full sm:w-auto text-center">
              Contact Me
            </a>
            <a 
              href="https://drive.google.com/file/d/1qr-kwsqcy2VCDD_ZmiF6wa3vSSGuzy1V/view?usp=sharing" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-zinc-900 text-white border border-zinc-800 font-semibold rounded-lg hover:bg-zinc-800 transition-colors w-full sm:w-auto text-center"
            >
              Download Resume
            </a>
          </div>

          <div className="flex items-center gap-6 mt-8 text-zinc-500">
            <a href="https://github.com/bima46bayu" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/bima-bayu-sofana/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:bima46bayu25@gmail.com" className="hover:text-white transition-colors">
              <FaEnvelope size={24} />
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
