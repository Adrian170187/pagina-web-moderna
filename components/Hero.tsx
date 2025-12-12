import React, { useRef } from 'react';
import LogoMD from './LogoMD';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Using a darker, reddish abstract video loop to simulate "Red Plexus" feel.
  // Pexels video ID: 3129671 (Abstract network) or similar. 
  // We will overlay a red gradient to ensure the "Red Plexus" vibe if the source is neutral.
  const VIDEO_URL = "https://player.vimeo.com/external/315509939.sd.mp4?s=d7e759d58d924151a66938980b621e86098317a3&profile_id=164&oauth2_token_id=57447761"; // Abstract Plexus style

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
        {/* Color Overlay to get the "Red" tint mixed with Black */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-red-900/20 to-black pointer-events-none mix-blend-overlay" />
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4" ref={containerRef}>
        <div className="animate-fade-in-up">
          <LogoMD size="hero" />
        </div>
        
        <h1 className="mt-4 text-xl md:text-3xl font-display font-light tracking-[0.3em] text-white opacity-0 animate-[fadeInUp_1s_ease-out_0.5s_forwards]">
          MILLENNIALS <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-400">DESARROLLO</span>
        </h1>

        <p className="mt-6 max-w-lg text-gray-400 text-sm md:text-base font-sans font-light tracking-wide opacity-0 animate-[fadeInUp_1s_ease-out_1s_forwards]">
          Innovación digital para la nueva era.
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce text-white/50">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;