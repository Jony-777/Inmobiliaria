import React, { useState } from 'react';
import { Sparkles, Plus, Image as ImageIcon, MapPin, Building, ToggleLeft, ShieldAlert, CheckCircle } from 'lucide-react';
import { Property, PropertyFilter } from '../types';

interface PropertyFormProps {
  onAddProperty: (newProperty: Property) => void;
  setCurrentTab: (tab: 'explore' | 'favorites' | 'create') => void;
}

const PRESET_IMAGES = [
  {
    id: 'facade-1',
    name: 'Mansión Moderna',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'facade-2',
    name: 'Ático Cosmopolita',
    url: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'facade-3',
    name: 'Chalet de Piedra',
    url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'facade-4',
    name: 'Loft Industrial',
    url: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1200&q=80',
  }
];

const PRESET_FEATURES = [
  'Piscina Infinita',
  'Vistas al Mar',
  'Domótica Smart Home',
  'Gimnasio Privado',
  'Terraza Rooftop',
  'Jacuzzi Privado',
  'Jardín de 1000m²',
  'Cocina Gourmet',
  'Paneles Solares',
  'Cine Dolby Atmos',
  'Seguridad 24/7',
  'Garaje Privado'
];

export const PropertyForm: React.FC<PropertyFormProps> = ({ onAddProperty, setCurrentTab }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    operation: 'venta' as 'venta' | 'renta',
    city: 'Madrid',
    neighborhood: '',
    address: '',
    type: 'casa' as 'casa' | 'departamento' | 'villa' | 'penthouse' | 'loft',
    bedrooms: '3',
    bathrooms: '2',
    area: '150',
    yearBuilt: '2022',
    imageUrl: PRESET_IMAGES[0].url,
    customImageUrl: '',
    selectedFeatures: [] as string[],
  });

  const [errorMess, setErrorMess] = useState('');
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFeatureToggle = (feature: string) => {
    setFormData((prev) => {
      const current = [...prev.selectedFeatures];
      if (current.includes(feature)) {
        return { ...prev, selectedFeatures: current.filter((f) => f !== feature) };
      } else {
        return { ...prev, selectedFeatures: [...current, feature] };
      }
    });
  };

  const presetSelected = (url: string) => {
    setFormData((prev) => ({ ...prev, imageUrl: url, customImageUrl: '' }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const {
      title,
      description,
      price,
      operation,
      city,
      neighborhood,
      address,
      type,
      bedrooms,
      bathrooms,
      area,
      yearBuilt,
      imageUrl,
      customImageUrl,
      selectedFeatures,
    } = formData;

    if (!title || !description || !price || !neighborhood || !address) {
      setErrorMess('Por favor, rellene todos los campos marcados con asterisco (*)');
      return;
    }

    const priceNum = Number(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setErrorMess('Por favor, introduzca un precio válido de mercado.');
      return;
    }

    // Determine final image
    const finalImage = customImageUrl.trim() ? customImageUrl.trim() : imageUrl;

    const newProperty: Property = {
      id: `prop-custom-${Date.now()}`,
      title,
      description,
      price: priceNum,
      location: {
        city,
        neighborhood,
        address,
      },
      type,
      operation,
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      area: Number(area),
      images: [finalImage, 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'],
      features: selectedFeatures.length > 0 ? selectedFeatures : ['Garaje Privado', 'Seguridad 24/7'],
      agent: {
        name: 'Elena Rostova',
        phone: '+34 612 345 678',
        email: 'elena.r@luxurydomus.com',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
        rating: 4.9,
      },
      yearBuilt: Number(yearBuilt),
      featured: false,
    };

    onAddProperty(newProperty);
    setSuccess(true);
    setErrorMess('');

    // Reset Form
    setTimeout(() => {
      setSuccess(false);
      setCurrentTab('explore');
    }, 2800);
  };

  return (
    <div className="max-w-4xl mx-auto rounded-2xl border border-zinc-150 bg-white p-6 sm:p-8 shadow-sm">
      {/* Title */}
      <div id="form-hero-header" className="border-b border-zinc-100 pb-5 mb-6 text-center sm:text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
            Publicar tu Propiedad en Jonny Propiedades
          </h2>
          <p className="font-sans text-xs text-zinc-500 mt-1">
            Completa la información técnica básica. Tu inmueble estará disponible para búsqueda de inmediato.
          </p>
        </div>
        <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 mx-auto sm:mx-0">
          <Sparkles className="h-5.5 w-5.5" />
        </div>
      </div>

      {success ? (
        <div className="py-12 text-center space-y-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mx-auto border border-emerald-200">
            <CheckCircle className="h-8 w-8" />
          </div>
          <h3 className="font-sans text-lg font-bold text-stone-900">¡Tu propiedad ha sido publicada con éxito!</h3>
          <p className="font-sans text-sm text-zinc-500 px-4 max-w-md mx-auto">
            La propiedad se ha incorporado en el listado de inmuebles disponibles del portal. Redirigiendo a la pantalla de exploración...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {errorMess && (
            <div className="flex gap-2.5 rounded-xl bg-rose-50 p-4 border border-rose-150 text-rose-800">
              <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0" />
              <span className="font-sans text-xs leading-normal">{errorMess}</span>
            </div>
          )}

          {/* Section 1: Basic details */}
          <div className="space-y-4">
            <h3 className="font-sans text-xs font-bold text-stone-950 uppercase tracking-widest border-l-2 border-stone-900 pl-2.5 mb-4">
              1. Información básica
            </h3>

            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">Título del anuncio *</label>
              <input
                id="form-title"
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Ej. Increíble chalet con jardín maduro y vistas abiertas"
                className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900 transition-colors"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">Descripción completa *</label>
              <textarea
                id="form-description"
                name="description"
                required
                rows={4}
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe los aspectos clave, calidades, distribución, orientación solar, calidez interior..."
                className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900 transition-colors resize-none h-28"
              />
            </div>

            {/* Grid Price, Operation & Type */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">Tipo de operación *</label>
                <select
                  id="form-operation"
                  name="operation"
                  value={formData.operation}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                >
                  <option value="venta">Venta</option>
                  <option value="renta">Renta semanal / mensual</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">Precio de salida ($ MXN) *</label>
                <input
                  id="form-price"
                  type="number"
                  name="price"
                  required
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="Ej. 1200000 o 3500"
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">Tipo de Inmueble</label>
                <select
                  id="form-type"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                >
                  <option value="casa">Casa</option>
                  <option value="departamento">Departamento</option>
                  <option value="villa">Villa de Lujo</option>
                  <option value="penthouse">Penthouse</option>
                  <option value="loft">Loft</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Specifications & Location */}
          <div className="space-y-4 pt-4 border-t border-zinc-50">
            <h3 className="font-sans text-xs font-bold text-stone-955 uppercase tracking-widest border-l-2 border-stone-900 pl-2.5 mb-4">
              2. Ubicación y Ficha técnica
            </h3>

            {/* Grid City, Neighborhood y Address */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">Ciudad *</label>
                <select
                  id="form-city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                >
                  <option value="Madrid">Madrid</option>
                  <option value="Barcelona">Barcelona</option>
                  <option value="Ibiza">Ibiza</option>
                  <option value="Marbella">Marbella</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">Barrio *</label>
                <input
                  id="form-neighborhood"
                  type="text"
                  name="neighborhood"
                  required
                  value={formData.neighborhood}
                  onChange={handleInputChange}
                  placeholder="Ej. Salamanca, Poblenou o Golden Mile"
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">Dirección completa *</label>
                <input
                  id="form-address"
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Ej. Calle Serrano, 48"
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>
            </div>

            {/* Grid Bedrooms, Bathrooms, Area, Built Year */}
            <div className="grid gap-4 grid-cols-2 sm:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">Habitaciones</label>
                <input
                  id="form-bedrooms"
                  type="number"
                  name="bedrooms"
                  min="0"
                  value={formData.bedrooms}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">Cuartos de baño</label>
                <input
                  id="form-bathrooms"
                  type="number"
                  name="bathrooms"
                  min="0"
                  value={formData.bathrooms}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">Superficie útil (m²)</label>
                <input
                  id="form-area"
                  type="number"
                  name="area"
                  min="5"
                  value={formData.area}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">Año construcción</label>
                <input
                  id="form-yearBuilt"
                  type="number"
                  name="yearBuilt"
                  min="1900"
                  max="2027"
                  value={formData.yearBuilt}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-stone-900 focus:border-stone-900"
                />
              </div>
            </div>
          </div>

          {/* Section 3: High resolution Images Choice */}
          <div className="space-y-4 pt-4 border-t border-zinc-50">
            <h3 className="font-sans text-xs font-bold text-stone-955 uppercase tracking-widest border-l-2 border-stone-900 pl-2.5 mb-2">
              3. Galería de imágenes de alta fidelidad
            </h3>
            <p className="font-sans text-xs text-zinc-500 mb-4">
              Seleccione una de nuestras fachadas profesionales prediseñadas o ingrese un enlace de imagen personalizado.
            </p>

            {/* Quick Presets Selection panel */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PRESET_IMAGES.map((img) => {
                const isSelected = formData.imageUrl === img.url && !formData.customImageUrl;
                return (
                  <div
                    key={img.id}
                    id={`form-img-preset-${img.id}`}
                    onClick={() => presetSelected(img.url)}
                    className={`relative cursor-pointer aspect-16/10 rounded-xl overflow-hidden border-2 transition-all ${
                      isSelected 
                        ? 'border-amber-600 ring-2 ring-amber-600/20 shadow-md scale-98' 
                        : 'border-zinc-150 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-stone-900/40 p-2 flex items-end">
                      <span className="font-sans text-[10px] font-bold text-white uppercase tracking-tight">{img.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Custom Image input link */}
            <div className="pt-3">
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">O introduce un enlace de imagen personalizado (Unsplash, etc.)</label>
              <div className="relative">
                <input
                  id="form-custom-url"
                  type="text"
                  name="customImageUrl"
                  value={formData.customImageUrl}
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full rounded-xl border border-zinc-200 bg-white p-3 pl-10 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
                />
                <ImageIcon className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
              </div>
            </div>
          </div>

          {/* Section 4: Features checklists */}
          <div className="space-y-4 pt-4 border-t border-zinc-50">
            <h3 className="font-sans text-xs font-bold text-stone-955 uppercase tracking-widest border-l-2 border-stone-900 pl-2.5 mb-3">
              4. Comodidades y Características Premium
            </h3>

            <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
              {PRESET_FEATURES.map((feat) => {
                const checked = formData.selectedFeatures.includes(feat);
                return (
                  <label
                    key={feat}
                    className={`flex items-center gap-3 rounded-xl border p-3 cursor-pointer transition-colors ${
                      checked 
                        ? 'bg-amber-500/5 border-amber-600/35 text-stone-950 font-semibold' 
                        : 'bg-white border-zinc-200 text-stone-605'
                    }`}
                    onClick={() => handleFeatureToggle(feat)}
                  >
                    <input
                      id={`form-check-feature-${feat.replace(/\s+/g, '')}`}
                      type="checkbox"
                      checked={checked}
                      readOnly
                      className="rounded border-zinc-300 text-amber-600 focus:ring-amber-500 h-4 w-4"
                    />
                    <span className="font-sans text-xs">{feat}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Submit Action CTA */}
          <div className="pt-6 border-t border-zinc-100 flex items-center justify-end">
            <button
              id="form-submit-btn"
              type="submit"
              className="px-8 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-sans text-xs font-bold tracking-wide shadow-md transition-all active:scale-97 cursor-pointer flex items-center gap-2"
            >
              <Plus className="h-4.5 w-4.5" />
              <span>Publicar Ahora</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
