"use client";

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Instagram, Mail, MessageCircle, MapPin, ChevronDown } from 'lucide-react';
import ImageCarousel from '@/components/ImageCarousel';

export default function Home() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [activeEventTab, setActiveEventTab] = useState<'social' | 'corporativo'>('social');
  
  const onSubmit = (data: any) => {
    const phoneNumber = "5491132747900";
    const baseMessage = "¡Hola! Me gustaría recibir un presupuesto para mi evento y agendar una visita con ustedes 😃\n\n";
    
    let details = `*Datos del Evento:*\n`;
    details += `- Nombre: ${data.nombreApellido}\n`;
    details += `- Email: ${data.email}\n`;
    details += `- Teléfono: ${data.telefono}\n`;
    details += `- Tipo: ${data.tipoEvento} (${data.subTipoEvento || 'Otro'})\n`;
    details += `- Fecha: ${data.fecha}\n`;
    details += `- Invitados: ${data.invitados}\n`;
    details += `- Ceremonia: ${data.ceremonia}\n`;
    details += `- Estilo: ${data.estilo}\n`;
    details += `- Barra: ${data.barra}\n`;
    details += `- Equipamiento: ${data.equipamiento}\n`;
    details += `- Entretenimiento: ${Array.isArray(data.entretenimiento) ? data.entretenimiento.join(', ') : data.entretenimiento}\n`;
    if (data.comentarios) details += `- Comentarios: ${data.comentarios}\n`;

    const fullMessage = encodeURIComponent(baseMessage + details);
    window.open(`https://wa.me/${phoneNumber}?text=${fullMessage}`, '_blank');
  };

  const tipoEvento = watch("tipoEvento");

  return (
    <main className="min-h-screen bg-brand-cream selection:bg-brand-olive selection:text-brand-cream">
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 bg-brand-dark-green overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/WhatsApp Image 2026-01-16 at 11.50.24.jpeg" 
            alt="Azahares de Escobar Background" 
            className="w-full h-full object-cover object-center"
          />
          {/* Overlay to ensure text readability */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 space-y-6 max-w-5xl">
          <h1 className="font-cinzel text-5xl md:text-8xl lg:text-9xl text-white tracking-[0.2em] leading-tight animate-fade-in opacity-0" style={{ animationDelay: '0.2s' }}>
            AZAHARES
            <span className="block text-2xl md:text-4xl lg:text-5xl tracking-[0.5em] mt-2 opacity-90 text-white">DE ESCOBAR</span>
          </h1>
          
          <div className="h-px w-24 md:w-48 bg-brand-light-green mx-auto animate-fade-in opacity-0" style={{ animationDelay: '0.4s' }}></div>
          
          <p className="font-script text-2xl md:text-5xl text-brand-light-green italic animate-fade-in opacity-0" style={{ animationDelay: '0.6s' }}>
            Donde la Naturaleza Celebra con vos
          </p>
        </div>

        <button 
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-brand-cream flex flex-col items-center gap-2 transition-all hover:text-brand-light-green animate-bounce"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.3em]">Explorar</span>
          <ChevronDown size={20} strokeWidth={1.5} />
        </button>
      </section>

      {/* Info & Form Section */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          
          {/* New Event Toggle Section */}
          <div className="mb-24">
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
              <button 
                onClick={() => setActiveEventTab('social')}
                className={`px-8 py-4 rounded-full font-cinzel text-sm md:text-base tracking-[0.2em] transition-all duration-300 border-2 ${
                  activeEventTab === 'social' 
                  ? 'bg-brand-dark-green text-white border-brand-dark-green shadow-xl' 
                  : 'bg-transparent text-brand-dark-green border-brand-olive/30 hover:border-brand-dark-green'
                }`}
              >
                NUESTROS EVENTOS SOCIALES
              </button>
              <button 
                onClick={() => setActiveEventTab('corporativo')}
                className={`px-8 py-4 rounded-full font-cinzel text-sm md:text-base tracking-[0.2em] transition-all duration-300 border-2 ${
                  activeEventTab === 'corporativo' 
                  ? 'bg-brand-dark-green text-white border-brand-dark-green shadow-xl' 
                  : 'bg-transparent text-brand-dark-green border-brand-olive/30 hover:border-brand-dark-green'
                }`}
              >
                NUESTROS EVENTOS CORPORATIVOS
              </button>
            </div>

            <div className="text-center mb-12 animate-fade-in">
              <p className="font-sans text-brand-olive italic text-lg mb-8">"a la espera de agregar informacion"</p>
              <ImageCarousel />
            </div>
          </div>

          {/* 1. Header Text */}
          <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
            <h2 className="font-cinzel text-3xl md:text-5xl text-brand-dark-green leading-tight">
              ¡Comentanos qué evento querés realizar y te enviaremos un presupuesto a tu medida!
            </h2>
            <div className="h-1 w-24 bg-brand-olive mx-auto"></div>
          </div>

          {/* 2. Info Boxes Side by Side */}
          <div className="grid md:grid-cols-2 gap-8 mb-24">
            <div className="bg-white/40 p-8 md:p-10 rounded-3xl border border-brand-olive/10 backdrop-blur-sm shadow-xl shadow-brand-dark-green/5 flex flex-col justify-center">
              <h3 className="font-cinzel text-2xl mb-8 text-brand-dark-green border-b border-brand-olive/20 pb-4 italic tracking-wide">El salón incluye:</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 font-sans text-brand-dark-green/90">
                {['Coordinación del evento', 'Capacidad hasta 280 personas', '3 hectáreas de parque', 'Estacionamiento Privado', 'Seguridad y Limpieza', 'Mesas, Sillas y Mantelería', 'Equipamiento Técnico', 'Espacio para ceremonia'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm md:text-base">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-olive flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-dark-green text-brand-cream p-8 md:p-10 rounded-3xl shadow-2xl flex flex-col justify-center">
              <h3 className="font-cinzel text-2xl mb-6 tracking-wide italic">Información General</h3>
              <div className="space-y-4 font-sans text-lg opacity-95">
                <p className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-brand-light-green rounded-full"></span>
                  Duración: hasta 8 hs (9 hs con ceremonia)
                </p>
                <p className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-brand-light-green rounded-full"></span>
                  Horario máximo: 02:00 AM
                </p>
              </div>
            </div>
          </div>

          {/* 3. Form Centered */}
          <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(27,62,37,0.15)] border border-brand-olive/5">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-10 font-sans">
                
                <div className="space-y-6">
                  <div className="relative group">
                    <input {...register("nombreApellido", { required: true })} placeholder="Nombre y Apellido*" className="peer w-full py-3 border-b-2 border-brand-olive/20 focus:border-brand-dark-green outline-none transition-all placeholder-transparent" />
                    <label className="absolute left-0 -top-3.5 text-brand-dark-green/60 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-brand-dark-green peer-focus:text-sm">Nombre y Apellido*</label>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="relative group">
                      <input {...register("email", { required: true })} type="email" placeholder="Email*" className="peer w-full py-3 border-b-2 border-brand-olive/20 focus:border-brand-dark-green outline-none transition-all placeholder-transparent" />
                      <label className="absolute left-0 -top-3.5 text-brand-dark-green/60 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-brand-dark-green peer-focus:text-sm">Email*</label>
                    </div>
                    <div className="relative group">
                      <input {...register("telefono", { required: true })} placeholder="Teléfono*" className="peer w-full py-3 border-b-2 border-brand-olive/20 focus:border-brand-dark-green outline-none transition-all placeholder-transparent" />
                      <label className="absolute left-0 -top-3.5 text-brand-dark-green/60 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-brand-dark-green peer-focus:text-sm">Teléfono*</label>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="font-cinzel text-sm tracking-wider text-brand-dark-green uppercase">Tipo de Evento</p>
                  <div className="flex gap-8">
                    {['SOCIAL', 'EMPRESARIAL'].map(type => (
                      <label key={type} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center">
                          <input type="radio" value={type} {...register("tipoEvento", { required: true })} className="peer appearance-none w-5 h-5 border-2 border-brand-olive rounded-full checked:bg-brand-dark-green transition-all" />
                          <div className="absolute w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100 transition-all"></div>
                        </div>
                        <span className="text-sm font-medium text-brand-dark-green/80 group-hover:text-brand-dark-green">{type}</span>
                      </label>
                    ))}
                  </div>

                  {tipoEvento && (
                    <div className="grid grid-cols-2 gap-3 mt-4 animate-fade-in bg-brand-cream/30 p-4 rounded-xl border border-brand-olive/10">
                      {(tipoEvento === 'SOCIAL' 
                        ? ['Aniversario/Cumpleaños', 'Bautismo/Comunión', 'Casamiento', 'Cena de Egresados', 'Fiesta de 15', 'Otros']
                        : ['Cocktail', 'Curso/Taller', 'Evento de cierre de año', 'Family Day', 'Lanzamiento de producto', 'Otros']
                      ).map(item => (
                        <label key={item} className="flex items-center gap-2 text-xs cursor-pointer hover:text-brand-dark-green transition-colors">
                          <input type="radio" value={item} {...register("subTipoEvento")} className="accent-brand-dark-green" />
                          {item}
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-brand-dark-green/60 font-bold">Fecha del evento*</label>
                    <input {...register("fecha", { required: true })} type="date" className="w-full py-2 border-b border-brand-olive/30 focus:border-brand-dark-green outline-none transition-all bg-transparent" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-brand-dark-green/60 font-bold">Invitados (80-280)*</label>
                    <input {...register("invitados", { required: true, min: 80, max: 280 })} type="number" placeholder="80" className="w-full py-2 border-b border-brand-olive/30 focus:border-brand-dark-green outline-none transition-all bg-transparent" />
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="font-cinzel text-sm tracking-wider text-brand-dark-green uppercase">¿Ceremonia en el parque?</p>
                  <div className="flex gap-8">
                    {['Si', 'No'].map(val => (
                      <label key={val} className="flex items-center gap-3 cursor-pointer">
                        <input type="radio" value={val} {...register("ceremonia")} className="accent-brand-dark-green w-4 h-4" />
                        <span className="text-sm">{val}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-brand-dark-green/60 font-bold">Estilo*</label>
                    <select {...register("estilo", { required: true })} className="w-full py-2 border-b border-brand-olive/30 focus:border-brand-dark-green outline-none bg-transparent">
                      <option value="Formal (menú al plato)">Formal (menú al plato)</option>
                      <option value="Informal">Informal</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-brand-dark-green/60 font-bold">Barra de tragos*</label>
                    <div className="flex gap-6 py-2">
                      {['Si', 'No'].map(val => (
                        <label key={val} className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" value={val} {...register("barra")} className="accent-brand-dark-green" />
                          <span className="text-sm">{val}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="font-cinzel text-sm tracking-wider text-brand-dark-green uppercase">Equipamiento Técnico*</p>
                  <div className="space-y-3">
                    {['CON BAILE: DJ + Iluminación + Sonido', 'SIN BAILE: Técnico + Música ambiental'].map(item => (
                      <label key={item} className="flex items-center gap-3 cursor-pointer p-3 border border-brand-olive/10 rounded-xl hover:bg-brand-cream/30 transition-all">
                        <input type="radio" value={item} {...register("equipamiento")} className="accent-brand-dark-green" />
                        <span className="text-xs md:text-sm">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="font-cinzel text-sm tracking-wider text-brand-dark-green uppercase">Entretenimiento</p>
                  <div className="grid grid-cols-2 gap-3">
                    {['Cancha de fútbol 8', 'Cancha de vóley', 'Cancha de fútbol tennis', 'Metegol', 'Ninguna'].map(item => (
                      <label key={item} className="flex items-center gap-2 text-xs cursor-pointer">
                        <input type="checkbox" value={item} {...register("entretenimiento")} className="accent-brand-dark-green rounded" />
                        {item}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <textarea {...register("comentarios")} placeholder="Comentarios adicionales..." className="w-full p-4 bg-brand-cream/20 border-2 border-brand-olive/10 focus:border-brand-dark-green outline-none rounded-2xl h-32 transition-all placeholder:text-brand-dark-green/40"></textarea>
                  <p className="text-[10px] text-brand-olive text-right italic">Enviaremos la propuesta por Whatsapp a la mayor brevedad posible.</p>
                </div>

                <button type="submit" className="w-full bg-brand-dark-green text-brand-cream py-5 rounded-2xl font-cinzel text-lg tracking-[0.2em] hover:bg-brand-olive transition-all shadow-xl shadow-brand-dark-green/20 transform hover:-translate-y-1">
                  ENVIAR SOLICITUD
                </button>
              </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark-green text-brand-cream py-24 px-6 md:px-12 border-t-8 border-brand-olive">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
            
            <div className="space-y-8">
              <h4 className="font-cinzel text-2xl tracking-widest text-brand-light-green">CONTACTO</h4>
              <div className="space-y-6">
                <a href="mailto:info@azaharesdeescobar.com.ar" className="group flex items-center gap-4 transition-all hover:translate-x-2">
                  <div className="p-3 bg-brand-cream/10 rounded-full group-hover:bg-brand-light-green/20 transition-all">
                    <Mail size={20} className="text-brand-light-green" />
                  </div>
                  <span className="font-sans text-sm md:text-base border-b border-transparent group-hover:border-brand-light-green">info@azaharesdeescobar.com.ar</span>
                </a>
                <a href="https://wa.me/5491132747900" target="_blank" className="group flex items-center gap-4 transition-all hover:translate-x-2">
                  <div className="p-3 bg-brand-cream/10 rounded-full group-hover:bg-brand-light-green/20 transition-all">
                    <MessageCircle size={20} className="text-brand-light-green" />
                  </div>
                  <span className="font-sans text-sm md:text-base border-b border-transparent group-hover:border-brand-light-green">+54 9 11 3274 7900</span>
                </a>
              </div>
            </div>

            <div className="space-y-8">
              <h4 className="font-cinzel text-2xl tracking-widest text-brand-light-green">UBICACIÓN</h4>
              <div className="space-y-6">
                <a href="https://maps.app.goo.gl/g8vhBvG27RQWoqwZ9" target="_blank" className="group flex items-start gap-4 transition-all hover:translate-x-2">
                  <div className="p-3 bg-brand-cream/10 rounded-full group-hover:bg-brand-light-green/20 transition-all">
                    <MapPin size={20} className="text-brand-light-green" />
                  </div>
                  <div className="font-sans text-sm md:text-base leading-relaxed">
                    <span>Juan Mermoz Sur 1530,<br />Belén de Escobar, Provincia de BA</span>
                  </div>
                </a>
                <div className="pl-14">
                  <a href="https://maps.app.goo.gl/dkKq4L2kKbdqxejPA" target="_blank" className="text-xs uppercase tracking-[0.2em] text-brand-light-green hover:text-brand-cream border-b border-brand-light-green transition-all pb-1">
                    Ruta desde CABA
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-8 text-center md:text-right">
              <h4 className="font-cinzel text-2xl tracking-widest text-brand-light-green uppercase">Seguinos</h4>
              <div className="flex justify-center md:justify-end gap-6">
                <a href="https://www.instagram.com/azaharesdeescobar/" target="_blank" className="p-4 bg-brand-cream/10 rounded-full hover:bg-brand-light-green hover:text-brand-dark-green transition-all transform hover:-translate-y-2">
                  <Instagram size={24} />
                </a>
                <a href="https://ar.pinterest.com/azaharesdeescobar/" target="_blank" className="p-4 bg-brand-cream/10 rounded-full hover:bg-brand-light-green hover:text-brand-dark-green transition-all transform hover:-translate-y-2">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.966 1.406-5.966s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.162 0 7.396 2.966 7.396 6.929 0 4.135-2.607 7.462-6.225 7.462-1.214 0-2.354-.631-2.744-1.37l-.749 2.848c-.27 1.031-1.002 2.324-1.492 3.12 1.12.346 2.301.534 3.527.534 6.621 0 11.988-5.367 11.988-11.987C23.987 5.367 18.638 0 12.017 0z"/></svg>
                </a>
              </div>
              <p className="font-sans text-[10px] uppercase tracking-[0.4em] opacity-40 mt-12">
                © {new Date().getFullYear()} Azahares de Escobar
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
