import React from 'react';
import { Globe, QrCode, Code, ShoppingCart, ArrowRight } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 'web',
    title: 'Desarrollo Web',
    description: 'Sitios corporativos, landing pages y portales web de alto impacto visual y rendimiento.',
    icon: <Globe className="w-12 h-12 text-violet-400" />,
  },
  {
    id: 'qr',
    title: 'Menús QR',
    description: 'Sistemas digitales para restaurantes. Actualización en tiempo real y experiencia sin contacto.',
    icon: <QrCode className="w-12 h-12 text-cyan-400" />,
  },
  {
    id: 'software',
    title: 'Software a Medida',
    description: 'Soluciones empresariales personalizadas, CRMs, ERPs y automatización de procesos.',
    icon: <Code className="w-12 h-12 text-violet-400" />,
  },
  {
    id: 'ecommerce',
    title: 'Tienda Online',
    description: 'E-commerce robustos con pasarelas de pago integradas y gestión de inventario.',
    icon: <ShoppingCart className="w-12 h-12 text-cyan-400" />,
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-black relative">
        {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Nuestros <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-400">Servicios</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-600 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className="group relative p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl hover:border-zinc-700 transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex flex-col items-start h-full">
                <div className="mb-6 p-3 bg-black/50 rounded-lg border border-zinc-800 group-hover:border-white/20 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>
                <div className="flex items-center text-xs font-bold text-white uppercase tracking-wider group-hover:gap-2 transition-all">
                  <span>Explorar</span>
                  <ArrowRight size={14} className="ml-1 text-cyan-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;