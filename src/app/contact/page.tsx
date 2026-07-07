"use client";

import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaEnvelope } from "react-icons/fa";

export default function ContactPage() {
  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const message = formData.get("message");
    
    const text = `Halo Bima, perkenalkan saya ${name}.%0A%0A${message}`;
    window.open(`https://wa.me/6281949610888?text=${text}`, "_blank");
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-24 flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Contact</h1>
        <p className="text-zinc-400 leading-relaxed">
          Open for Full Time Opportunities, Graduate Programs, Software Engineering Roles, System Analyst Roles, and Technology Consulting Opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mt-4">
        
        {/* Contact Form UI */}
        <div className="md:col-span-3 flex flex-col gap-6">
          <form className="flex flex-col gap-4" onSubmit={handleWhatsAppSubmit}>
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-zinc-300">Name</label>
              <input 
                name="name"
                type="text" 
                id="name" 
                required
                className="w-full bg-zinc-900 border border-zinc-800 rounded-md px-4 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-700 focus:border-transparent transition-all"
                placeholder="John Doe"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-zinc-300">Message</label>
              <textarea 
                name="message"
                id="message" 
                rows={5}
                required
                className="w-full bg-zinc-900 border border-zinc-800 rounded-md px-4 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-700 focus:border-transparent transition-all resize-y"
                placeholder="How can I help you?"
              />
            </div>

            <button 
              type="submit"
              className="mt-2 w-full py-2.5 bg-zinc-100 text-zinc-900 font-semibold rounded-md hover:bg-white transition-colors"
            >
              Send Message via WhatsApp
            </button>
          </form>
        </div>

        {/* Social Links */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">Connect</h3>
          <div className="flex flex-col gap-4">
            <a href="mailto:bima46bayu25@gmail.com" className="flex items-center gap-3 text-zinc-400 hover:text-zinc-100 transition-colors">
              <FaEnvelope size={18} />
              <span className="text-sm font-medium text-wrap break-all">bima46bayu25@gmail.com</span>
            </a>
            <a href="https://wa.me/6281949610888" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-zinc-400 hover:text-zinc-100 transition-colors">
              <FaWhatsapp size={18} />
              <span className="text-sm font-medium">+62 819-4961-0888</span>
            </a>
            <a href="https://www.linkedin.com/in/bima-bayu-sofana/" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-zinc-400 hover:text-zinc-100 transition-colors">
              <FaLinkedin size={18} />
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
            <a href="https://github.com/bima46bayu" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-zinc-400 hover:text-zinc-100 transition-colors">
              <FaGithub size={18} />
              <span className="text-sm font-medium">bima46bayu</span>
            </a>
            <a href="https://instagram.com/bimaaa_46" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-zinc-400 hover:text-zinc-100 transition-colors">
              <FaInstagram size={18} />
              <span className="text-sm font-medium">@bimaaa_46</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
