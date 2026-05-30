import React from 'react';
import { Heart, Maximize, BedDouble, Bath, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (propertyId: string, event: React.MouseEvent) => void;
  onSelect: () => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  isFavorite,
  onToggleFavorite,
  onSelect,
}) => {
  const formattedPrice = property.price.toLocaleString('es-MX');
  const priceSuffix = property.operation === 'renta' ? '/ mes' : '';

  // Get localized property type name
  const getLocalizedType = (type: string) => {
    switch (type) {
      case 'casa': return 'Casa';
      case 'departamento': return 'Departamento';
      case 'villa': return 'Villa de Lujo';
      case 'penthouse': return 'Penthouse / Ático';
      case 'loft': return 'Loft de Diseño';
      default: return type;
    }
  };

  return (
    <motion.div
      id={`property-card-${property.id}`}
      whileHover={{ y: -6 }}
      onClick={onSelect}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-150 bg-white shadow-xs transition-shadow duration-300 hover:shadow-lg cursor-pointer"
    >
      {/* Property Image Container */}
      <div className="relative aspect-16/10 overflow-hidden bg-zinc-100">
        <img
          id={`property-card-img-${property.id}`}
          src={property.images[0]}
          alt={property.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between">
          <div className="flex gap-1.5">
            <span 
              id={`badge-operation-${property.id}`}
              className={`rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-xs ${
                property.operation === 'venta' 
                  ? 'bg-stone-900 border border-stone-800 text-white' 
                  : 'bg-emerald-600 border border-emerald-500 text-white'
              }`}
            >
              {property.operation === 'venta' ? 'En Venta' : 'En Renta'}
            </span>
            {property.featured && (
              <span 
                id={`badge-featured-${property.id}`}
                className="bg-amber-500 text-stone-950 rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide border border-amber-400"
              >
                Destacado
              </span>
            )}
          </div>

          {/* Favorite Toggle Button */}
          <button
            id={`btn-favorite-${property.id}`}
            onClick={(e) => onToggleFavorite(property.id, e)}
            className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-white/90 backdrop-blur-xs text-stone-800 shadow-sm transition-all hover:bg-white hover:scale-110 hover:shadow-md cursor-pointer"
          >
            <Heart 
              className={`h-4.5 w-4.5 transition-colors ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-stone-600 hover:text-red-500'
              }`} 
            />
          </button>
        </div>

        {/* Bottom Banner Area with Shadow Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-900/60 to-transparent p-4 pt-12">
          <p className="font-mono text-[10px] uppercase tracking-wider text-white/90">
            {getLocalizedType(property.type)}
          </p>
        </div>
      </div>

      {/* Property Details Content Area */}
      <div className="flex flex-grow flex-col p-5">
        {/* Location & Title */}
        <div className="mb-3">
          <div className="flex items-center gap-1 font-mono text-xs text-zinc-500">
            <MapPin className="h-3 w-3 inline text-amber-600" />
            <span>{property.location.neighborhood}, {property.location.city}</span>
          </div>
          <h3 className="mt-1.5 font-sans text-base font-semibold leading-snug text-stone-900 line-clamp-1 group-hover:text-amber-700 transition-colors">
            {property.title}
          </h3>
        </div>

        {/* Short info/features snippet */}
        <p className="font-sans text-xs text-zinc-500 line-clamp-2 md:line-clamp-2 leading-relaxed mb-4">
          {property.description}
        </p>

        {/* Divider */}
        <div className="mt-auto border-t border-zinc-100 pt-4">
          <div className="flex items-center justify-between">
            {/* Price section */}
            <div>
              <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">Precio base</p>
              <div className="flex items-baseline">
                <span className="font-sans text-lg font-bold tracking-tight text-stone-900">
                  ${formattedPrice}
                </span>
                {priceSuffix && (
                  <span className="font-sans text-xs text-zinc-500 ml-1">
                    {priceSuffix}
                  </span>
                )}
              </div>
            </div>

            {/* View controls */}
            <span className="flex items-center gap-1 font-sans text-xs font-semibold text-amber-700 group-hover:translate-x-1.5 transition-transform duration-200">
              Ver detalle
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        {/* Specifications Icons Row */}
        <div className="mt-4 flex gap-4 border-t border-zinc-50 pt-3 text-zinc-500">
          <div className="flex items-center gap-1">
            <BedDouble className="h-4 w-4 text-zinc-400" />
            <span className="font-mono text-xs text-stone-850 font-medium">{property.bedrooms} habs</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4 text-zinc-400" />
            <span className="font-mono text-xs text-stone-850 font-medium">{property.bathrooms} baños</span>
          </div>
          <div className="flex items-center gap-1 ml-auto">
            <Maximize className="h-4 w-4 text-zinc-400" />
            <span className="font-mono text-xs text-stone-850 font-medium">{property.area} m²</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
