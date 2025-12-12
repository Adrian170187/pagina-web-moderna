import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { QuoteFormData } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    company: '',
    serviceType: 'Desarrollo Web',
    budget: '',
    details: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format message for WhatsApp
    const message = `Hola MD, soy *${formData.name}* de *${formData.company}*.%0A%0AEstoy interesado en: *${formData.serviceType}*.%0APresupuesto estimado: *${formData.budget}*.%0A%0ADetalles:%0A${formData.details}`;
    
    // Use a placeholder number or allow user to configure
    const phoneNumber = "5215555555555"; // Replace with actual business number if known, using generic format
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-black relative">
       {/* Geometric overlay */}
       <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
       </div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-white mb-4">Cotizador <span className="text-cyan-400">Inteligente</span></h2>
            <p className="text-gray-400">Cuéntanos sobre tu proyecto y construyamos algo grandioso.</p>
        </div>

        <div className="bg-zinc-900/80 backdrop-blur-lg p-8 md:p-12 rounded-3xl border border-zinc-800 shadow-[0_0_50px_rgba(139,92,246,0.1)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Nombre</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                  placeholder="Tu nombre completo"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Empresa</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                  placeholder="Nombre de tu negocio"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Servicio de Interés</label>
                <select
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-all appearance-none cursor-pointer"
                >
                  <option>Desarrollo Web</option>
                  <option>Menú QR Digital</option>
                  <option>Software a Medida</option>
                  <option>E-commerce</option>
                  <option>App Móvil</option>
                  <option>Otro</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Presupuesto Estimado (USD)</label>
                <input
                  type="text"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-all"
                  placeholder="Ej: $1000 - $3000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Detalles del Proyecto</label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleChange}
                required
                rows={4}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-all resize-none"
                placeholder="Describe brevemente qué necesitas..."
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold text-lg uppercase tracking-widest rounded-lg hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 group"
            >
              <MessageCircle className="group-hover:rotate-12 transition-transform" />
              Cotizar vía WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;