import React, { useState } from 'react';
import { ArrowLeft, Heart, Calendar, Phone, Mail, CheckCircle2, Star, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { Property } from '../types';
import { MortgageCalculator } from './MortgageCalculator';

interface PropertyDetailProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (propertyId: string) => void;
  onBack: () => void;
}

export const PropertyDetail: React.FC<PropertyDetailProps> = ({
  property,
  isFavorite,
  onToggleFavorite,
  onBack,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [messageForm, setMessageForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: `Hola, estoy interesado en "${property.title}" (Ref: ${property.id}). Por favor, póngase en contacto conmigo.`,
    preferredDate: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setMessageForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageForm.name || !messageForm.email) return;

    // Save lead to localStorage
    try {
      const savedLeadsFile = localStorage.getItem('valeria-domus-leads');
      
      // If we don't have any leads in localStorage yet, we will initialize them in App.tsx or use empty/current
      const existingLeads = savedLeadsFile ? JSON.parse(savedLeadsFile) : [];
      
      const newLead = {
        id: 'lead-' + Date.now() + Math.random().toString(36).substr(2, 4),
        propertyId: property.id,
        propertyTitle: property.title,
        name: messageForm.name,
        email: messageForm.email,
        phone: messageForm.phone,
        message: messageForm.message,
        preferredDate: messageForm.preferredDate,
        dateCreated: new Date().toISOString(),
        status: 'nuevo' as const
      };
      
      localStorage.setItem('valeria-domus-leads', JSON.stringify([newLead, ...existingLeads]));
    } catch (error) {
      console.error('Error saving lead to storage:', error);
    }

    setFormSubmitted(true);
    // Auto-reset after a few seconds
    setTimeout(() => {
      setFormSubmitted(false);
      setMessageForm({
        name: '',
        email: '',
        phone: '',
        message: `Hola, estoy interesado en "${property.title}" (Ref: ${property.id}). Por favor, póngase en contacto conmigo.`,
        preferredDate: '',
      });
    }, 4500);
  };

  const getLocalizedType = (type: string) => {
    switch (type) {
      case 'casa': return 'Casa Residencial';
      case 'departamento': return 'Departamento de Alto Standing';
      case 'villa': return 'Villa de Super Lujo';
      case 'penthouse': return 'Penthouse / Ático Dúplex';
      case 'loft': return 'Loft Arquitectónico';
      default: return type;
    }
  };

  return (
    <div className="space-y-6">
      {/* Back button & top metadata bar */}
      <div className="flex items-center justify-between">
        <button
          id="btn-back-to-list"
          onClick={onBack}
          className="group flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-stone-750 border border-zinc-150 transition-all hover:bg-stone-50 hover:text-stone-900 active:scale-97 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>Volver al listado</span>
        </button>

        <div className="flex gap-2">
          <button
            id="detail-favorite-toggle"
            onClick={() => onToggleFavorite(property.id)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
              isFavorite
                ? 'border-red-100 bg-red-50 text-red-600'
                : 'border-zinc-150 bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            <Heart className={`h-4.5 w-4.5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            <span>{isFavorite ? 'Guardado' : 'Favorito'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Images gallery and Specs */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Media gallery, description, details (8/12 widths) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Main big image carousel */}
          <div className="relative overflow-hidden rounded-2xl border border-zinc-150 bg-zinc-100 aspect-16/9">
            <img
              id="detail-property-main-img"
              src={property.images[activeImageIndex]}
              alt={property.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-all duration-500"
            />
            
            {/* Carousel navigation controls if more than 1 image */}
            {property.images.length > 1 && (
              <>
                <button
                  id="detail-carousel-prev"
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-stone-800 shadow-md backdrop-blur-xs transition-hover hover:bg-white active:scale-90"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  id="detail-carousel-next"
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-stone-800 shadow-md backdrop-blur-xs transition-hover hover:bg-white active:scale-90"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Bottom thumbnail selector bullets */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 rounded-full bg-stone-900/40 px-3 py-1.5 backdrop-blur-xs">
              {property.images.map((_, i) => (
                <button
                  key={i}
                  id={`detail-thumb-bullet-${i}`}
                  onClick={() => setActiveImageIndex(i)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    i === activeImageIndex ? 'w-5 bg-white' : 'bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Mini thumbnails bar */}
          <div className="grid grid-cols-3 gap-3">
            {property.images.map((img, i) => (
              <div 
                key={i}
                id={`detail-thumb-${i}`}
                onClick={() => setActiveImageIndex(i)}
                className={`relative aspect-16/10 cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                  i === activeImageIndex ? 'border-amber-500 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>

          {/* Property Specifications Detail Card */}
          <div className="rounded-2xl border border-zinc-150 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-5">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-600">
                  {getLocalizedType(property.type)} · REF: {property.id}
                </span>
                <h2 className="mt-1 font-sans text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                  {property.title}
                </h2>
                <div className="mt-2 flex items-center gap-1.5 font-sans text-xs text-zinc-500">
                  <span className="font-semibold text-stone-800">{property.location.address}</span>
                  <span>·</span>
                  <span>{property.location.neighborhood}</span>
                  <span>·</span>
                  <span className="text-zinc-400 capitalize">{property.location.city}</span>
                </div>
              </div>

              {/* Price section */}
              <div className="bg-stone-50 border border-zinc-100 px-5 py-3 rounded-xl min-w-[150px]">
                <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">Precio de mercado</p>
                <p className="font-sans text-2xl font-black tracking-tight text-stone-900">
                  ${property.price.toLocaleString('es-MX')}
                  {property.operation === 'renta' && <span className="text-xs font-normal text-zinc-500">/ mes</span>}
                </p>
                <p className="font-sans text-[10px] text-zinc-500 mt-0.5">
                  ${Math.round(property.price / property.area).toLocaleString('es-MX')} / m²
                </p>
              </div>
            </div>

            {/* Quick stats numbers bar */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 py-6 border-b border-zinc-100">
              <div className="text-center rounded-xl bg-zinc-50/50 p-3 border border-zinc-100">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">Dormitorios</p>
                <p className="font-sans text-lg font-bold text-stone-900 mt-1">{property.bedrooms}</p>
              </div>
              <div className="text-center rounded-xl bg-zinc-50/50 p-3 border border-zinc-100">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">Cuartos de baño</p>
                <p className="font-sans text-lg font-bold text-stone-900 mt-1">{property.bathrooms}</p>
              </div>
              <div className="text-center rounded-xl bg-zinc-50/50 p-3 border border-zinc-100">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">Superficie útil</p>
                <p className="font-sans text-lg font-bold text-stone-900 mt-1">{property.area} m²</p>
              </div>
              <div className="text-center rounded-xl bg-zinc-50/50 p-3 border border-zinc-100">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">Año construcción</p>
                <p className="font-sans text-lg font-bold text-stone-900 mt-1">{property.yearBuilt}</p>
              </div>
            </div>

            {/* Description */}
            <div className="py-6 border-b border-zinc-100">
              <h3 className="font-sans text-sm font-bold text-stone-950 uppercase tracking-tight mb-3">Descripción de la Propiedad</h3>
              <p className="font-sans text-sm text-zinc-600 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* Premium Features Grid Checklist */}
            <div className="pt-6">
              <h3 className="font-sans text-sm font-bold text-stone-950 uppercase tracking-tight mb-4">Comodidades y Detalles</h3>
              <div className="grid gap-3.5 grid-cols-1 sm:grid-cols-2">
                {property.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 font-sans text-sm text-stone-800">
                    <CheckCircle2 className="h-4.5 w-4.5 text-amber-600 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Embedded Mortgage simulation card */}
          {property.operation === 'venta' && (
            <div id="wrapper-mortgage-detail mt-6">
              <MortgageCalculator propertyPrice={property.price} />
            </div>
          )}
        </div>

        {/* Right Column: Agent information and booking form (4/12 widths) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Agent Information Box */}
          <div className="rounded-2xl border border-zinc-150 bg-white p-6 shadow-sm">
            <h3 className="font-sans text-xs font-bold text-stone-950 uppercase tracking-widest text-center border-b border-zinc-100 pb-3 mb-4">
              Asesor Comercial Asignado
            </h3>

            <div className="flex items-center gap-3.5 mb-5">
              <div className="relative h-15 w-15 overflow-hidden rounded-full border border-zinc-100 bg-zinc-100">
                <img
                  id="agent-avatar-img"
                  src={property.agent.avatar}
                  alt={property.agent.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-sans text-base font-bold text-stone-900 leading-snug">{property.agent.name}</h4>
                <p className="font-mono text-[10px] text-amber-600 capitalize">Broker inmobiliario premium</p>
                <div className="flex items-center gap-1 text-amber-500 mt-1">
                  <Star className="h-3 w-3 fill-amber-500" />
                  <span className="font-mono text-xs text-stone-900 font-bold">{property.agent.rating.toFixed(1)}</span>
                  <span className="text-[10px] text-zinc-400 font-sans">(42 operaciones)</span>
                </div>
              </div>
            </div>

            {/* Direct quick action buttons */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              <a 
                href={`tel:${property.agent.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-stone-50 py-2.5 font-mono text-xs font-semibold text-stone-800 hover:bg-stone-100 transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-stone-600" />
                Llamar
              </a>
              <a 
                href={`mailto:${property.agent.email}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white py-2.5 font-mono text-xs font-semibold text-stone-800 hover:bg-stone-50 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-stone-600" />
                Escribir
              </a>
            </div>

            {/* Complete Visite Booking Form / Message Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <span className="block border-t border-zinc-50 pt-4 font-sans text-xs font-bold text-indigo-950 uppercase tracking-tight">
                Agendar una Visita / Detalles
              </span>

              {/* Name */}
              <div>
                <input
                  id="input-booking-name"
                  type="text"
                  name="name"
                  placeholder="Tu nombre completo *"
                  required
                  value={messageForm.name}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-xs text-stone-900 placeholder-zinc-400 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              {/* Email */}
              <div>
                <input
                  id="input-booking-email"
                  type="email"
                  name="email"
                  placeholder="Correo electrónico *"
                  required
                  value={messageForm.email}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-xs text-stone-900 placeholder-zinc-400 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              {/* Phone */}
              <div>
                <input
                  id="input-booking-phone"
                  type="tel"
                  name="phone"
                  placeholder="Número de teléfono"
                  value={messageForm.phone}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-xs text-stone-900 placeholder-zinc-400 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              {/* Visite Date (Optionally scheduler) */}
              <div>
                <label className="block font-sans text-[10px] font-semibold text-stone-500 mb-1">Fecha sugerida para visitar</label>
                <div className="relative">
                  <input
                    id="input-booking-date"
                    type="date"
                    name="preferredDate"
                    value={messageForm.preferredDate}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-zinc-200 bg-white p-3 pl-10 text-xs text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                  />
                  <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
                </div>
              </div>

              {/* Text Area */}
              <div>
                <textarea
                  id="input-booking-msg"
                  name="message"
                  rows={3}
                  placeholder="Escribe tu mensaje..."
                  value={messageForm.message}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-xs text-stone-900 placeholder-zinc-400 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900 resize-none h-20"
                />
              </div>

              {/* Submit CTA */}
              <button
                id="btn-booking-submit"
                type="submit"
                className="w-full rounded-xl bg-stone-900 py-3 font-sans text-xs font-bold text-white shadow-md hover:bg-stone-800 transition-all cursor-pointer active:scale-95"
              >
                Enviar Solicitud
              </button>

              {/* Submit notification message */}
              {formSubmitted && (
                <div className="rounded-xl bg-emerald-50 p-3.5 border border-emerald-200 text-emerald-800 flex gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  <div className="font-sans text-[11px] leading-relaxed">
                    <span className="font-bold block">¡Solicitud recibida con éxito!</span>
                    {property.agent.name} se pondrá en contacto contigo en las próximas 3 horas laborables.
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Secure Buyer protection warning card */}
          <div className="rounded-2xl border border-zinc-150 bg-stone-50/50 p-6">
            <div className="flex gap-2 mb-2">
              <ShieldCheck className="h-5 w-5 text-amber-600" />
              <h4 className="font-sans text-xs font-bold text-stone-900 uppercase tracking-tight">Compra 100% Protegida</h4>
            </div>
            <p className="font-sans text-[11px] text-zinc-500 leading-normal">
              Todas las propiedades que forman parte de Jonny Propiedades son sujetas a exhaustivas auditorías fiscales, registrales y técnicas antes de su publicación para garantizarte una transacción rápida y completamente segura.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
