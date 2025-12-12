import React from 'react';
import LogoMD from './LogoMD';
import { Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

// Acacia Branch SVG Component - Designed to look like the provided image
const AcaciaBranch: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className} 
    fill="currentColor"
    aria-label="Rama de Acacia"
  >
    {/* Stem */}
    <path d="M50 95 Q 50 60 50 5" stroke="currentColor" strokeWidth="2" fill="none" />
    
    {/* Leaflets - Arranged to mimic the provided pinnate leaf image */}
    {/* Top Leaf */}
    <ellipse cx="50" cy="10" rx="5" ry="12" />
    
    {/* Left Side Leaves */}
    <ellipse cx="38" cy="28" rx="5" ry="11" transform="rotate(-25 38 28)" />
    <ellipse cx="38" cy="52" rx="5" ry="11" transform="rotate(-25 38 52)" />
    <ellipse cx="38" cy="76" rx="5" ry="11" transform="rotate(-25 38 76)" />
    
    {/* Right Side Leaves */}
    <ellipse cx="62" cy="28" rx="5" ry="11" transform="rotate(25 62 28)" />
    <ellipse cx="62" cy="52" rx="5" ry="11" transform="rotate(25 62 52)" />
    <ellipse cx="62" cy="76" rx="5" ry="11" transform="rotate(25 62 76)" />
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            {/* Brand */}
            <div className="flex flex-col items-center md:items-start mb-8 md:mb-0">
                <LogoMD size="lg" className="mb-2" />
                <p className="text-gray-500 text-sm">Innovación, Diseño y Desarrollo.</p>
            </div>

            {/* Socials */}
            <div className="flex gap-6">
                <a href="#" className="text-gray-400 hover:text-violet-500 transition-colors"><Instagram size={24} /></a>
                <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors"><Facebook size={24} /></a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors"><Linkedin size={24} /></a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Twitter size={24} /></a>
            </div>
        </div>

        {/* Separator */}
        <div className="h-px w-full bg-zinc-900 mb-8" />

        {/* Masonic / Esoteric Symbolism Section */}
        {/* Container for the reveal effect */}
        <div className="flex flex-col items-center justify-center pt-8 pb-4 group cursor-default">
            
            {/* The content that fades in together */}
            <div className="flex flex-col items-center transition-all duration-1000 ease-in-out opacity-10 group-hover:opacity-100 filter grayscale group-hover:grayscale-0">
                
                {/* Symbol */}
                <div className="text-[#DAA520] mb-4 drop-shadow-[0_0_8px_rgba(218,165,32,0.3)]">
                    <AcaciaBranch className="w-16 h-16" />
                </div>
                
                {/* Initials */}
                <p className="font-serif text-xs font-bold tracking-[0.6em] text-[#DAA520] drop-shadow-[0_0_5px_rgba(218,165,32,0.5)]">
                    AL∴G∴D∴G∴A∴D∴U∴
                </p>
            </div>

            <p className="text-zinc-800 text-[10px] mt-8">
                &copy; {new Date().getFullYear()} Millennials Desarrollo.
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;