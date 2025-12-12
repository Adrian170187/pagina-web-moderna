import React from 'react';
import { Terminal, Cpu, Network } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-zinc-950 relative overflow-hidden">
        {/* Decorational Circles */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Nosotros <span className="text-zinc-600">Somos</span><br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-400">El Futuro Digital</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              En <strong className="text-white">Millennials Desarrollo</strong>, fusionamos la creatividad con la ingeniería de software más avanzada. No solo escribimos código; construimos ecosistemas digitales que impulsan marcas hacia la nueva era tecnológica.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Nuestra filosofía se basa en la precisión, la estética minimalista y la funcionalidad robusta. Entendemos que cada pixel cuenta y cada milisegundo de rendimiento importa.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-4 border border-zinc-800 rounded-lg bg-black/40 text-center">
                    <h4 className="text-3xl font-display font-bold text-violet-500 mb-1">50+</h4>
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Proyectos</span>
                </div>
                <div className="p-4 border border-zinc-800 rounded-lg bg-black/40 text-center">
                    <h4 className="text-3xl font-display font-bold text-cyan-500 mb-1">100%</h4>
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Compromiso</span>
                </div>
                <div className="p-4 border border-zinc-800 rounded-lg bg-black/40 text-center">
                    <h4 className="text-3xl font-display font-bold text-white mb-1">24/7</h4>
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Soporte</span>
                </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
             <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-8">
                    <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-violet-500/50 transition-colors">
                        <Terminal className="text-violet-500 mb-4" size={32} />
                        <h3 className="text-white font-bold mb-2">Clean Code</h3>
                        <p className="text-gray-500 text-sm">Arquitectura escalable y mantenible.</p>
                    </div>
                     <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-cyan-500/50 transition-colors">
                        <Network className="text-cyan-500 mb-4" size={32} />
                        <h3 className="text-white font-bold mb-2">Conectividad</h3>
                        <p className="text-gray-500 text-sm">Integraciones API complejas y fluidas.</p>
                    </div>
                </div>
                <div className="space-y-4">
                     <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-white/30 transition-colors">
                        <Cpu className="text-white mb-4" size={32} />
                        <h3 className="text-white font-bold mb-2">Innovación</h3>
                        <p className="text-gray-500 text-sm">Uso de las últimas tecnologías de IA y Web3.</p>
                    </div>
                </div>
             </div>
             {/* Decorative background element behind cards */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-violet-500/10 to-cyan-500/10 rounded-full blur-2xl -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;