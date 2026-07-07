"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export function ImageLightbox({ src, alt, children }: { src: string, alt: string, children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <div onClick={() => setIsOpen(true)} className="cursor-pointer h-full w-full">
        {children}
      </div>

      {isOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setIsOpen(false)}
        >
          <button 
            className="absolute top-6 right-6 p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-[110]"
            onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
          >
            <X size={24} />
          </button>
          
          <div 
            className="relative w-full max-w-5xl h-[80vh] rounded-lg overflow-hidden flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image 
              src={src}
              alt={alt}
              fill
              className="object-contain drop-shadow-2xl"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </>
  );
}
