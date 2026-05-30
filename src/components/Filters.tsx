import React from 'react';
import { Search, MapPin, DollarSign, ArrowUpDown, RefreshCw, Layers } from 'lucide-react';
import { PropertyFilter } from '../types';
import { CITIES } from '../data';

interface FiltersProps {
  filters: PropertyFilter;
  setFilters: React.Dispatch<React.SetStateAction<PropertyFilter>>;
  onClear: () => void;
  resultsCount: number;
}

export const Filters: React.FC<FiltersProps> = ({ filters, setFilters, onClear, resultsCount }) => {
  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, searchQuery: e.target.value }));
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, city: e.target.value }));
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, type: e.target.value }));
  };

  const handleBedroomsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, bedrooms: e.target.value }));
  };

  const handlePriceChange = (field: 'minPrice' | 'maxPrice', value: number) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleOperationChange = (op: 'venta' | 'renta' | 'todos') => {
    setFilters((prev) => ({ ...prev, operation: op }));
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, sortBy: e.target.value as any }));
  };

  return (
    <div id="filter-panel" className="rounded-2xl border border-zinc-150 bg-white p-6 shadow-sm">
      {/* Operation Type Switch tabs */}
      <div className="mb-6 flex justify-between items-center border-b border-zinc-100 pb-4">
        <div>
          <h2 className="text-sm font-semibold text-stone-900 tracking-tight">Buscar Propiedades</h2>
          <p className="font-mono text-[10px] text-zinc-400 mt-0.5">{resultsCount} encontradas</p>
        </div>
        
        {/* Toggle Rent/Sale */}
        <div id="op-toggle" className="flex rounded-lg bg-zinc-50 p-1">
          {(['todos', 'venta', 'renta'] as const).map((op) => (
            <button
              key={op}
              id={`op-btn-${op}`}
              onClick={() => handleOperationChange(op)}
              className={`rounded-md px-3.5 py-1 text-xs font-medium capitalize transition-all ${
                filters.operation === op
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              {op === 'todos' ? 'Todos' : op === 'renta' ? 'Renta' : 'Venta'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
        {/* Search Input */}
        <div id="search-input-wrapper">
          <label className="block text-xs font-semibold text-stone-700 tracking-tight mb-2">Palabras clave</label>
          <div className="relative">
            <input
              id="input-text-search"
              type="text"
              placeholder="Ej. Casa minimalista, alberca, Serrano..."
              value={filters.searchQuery}
              onChange={handleTextChange}
              className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 placeholder-zinc-400 focus:border-stone-900 focus:ring-1 focus:ring-stone-900 focus:outline-none transition-colors"
            />
            <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-zinc-400" />
          </div>
        </div>

        {/* Location Dropdown */}
        <div id="city-group">
          <label className="block text-xs font-semibold text-stone-700 tracking-tight mb-2">Ubicación</label>
          <div className="relative">
            <select
              id="select-city"
              value={filters.city}
              onChange={handleCityChange}
              className="w-full appearance-none rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-10 text-sm text-stone-900 focus:border-stone-900 focus:ring-1 focus:ring-stone-900 focus:outline-none transition-colors"
            >
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city === 'Todas' ? 'Todas las ciudades' : city}
                </option>
              ))}
            </select>
            <MapPin className="absolute left-3.5 top-3 h-4.5 w-4.5 text-zinc-400" />
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-zinc-500">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
            </div>
          </div>
        </div>

        {/* Property Type Dropdown */}
        <div id="type-group">
          <label className="block text-xs font-semibold text-stone-700 tracking-tight mb-2">Tipo de Propiedad</label>
          <div className="relative">
            <select
              id="select-type"
              value={filters.type}
              onChange={handleTypeChange}
              className="w-full appearance-none rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-10 text-sm text-stone-900 focus:border-stone-900 focus:ring-1 focus:ring-stone-900 focus:outline-none transition-colors"
            >
              <option value="todos">Todos los tipos</option>
              <option value="casa">Casa</option>
              <option value="departamento">Departamento</option>
              <option value="villa">Villa</option>
              <option value="penthouse">Penthouse / Ático</option>
              <option value="loft">Loft</option>
            </select>
            <Layers className="absolute left-3.5 top-3 h-4.5 w-4.5 text-zinc-400" />
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-zinc-500">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
            </div>
          </div>
        </div>

        {/* Bedrooms Dropdown */}
        <div id="bedrooms-group">
          <label className="block text-xs font-semibold text-stone-700 tracking-tight mb-2">Habitaciones</label>
          <div className="relative">
            <select
              id="select-bedrooms"
              value={filters.bedrooms}
              onChange={handleBedroomsChange}
              className="w-full appearance-none rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-10 text-sm text-stone-900 focus:border-stone-900 focus:ring-1 focus:ring-stone-900 focus:outline-none transition-colors"
            >
              <option value="todos">Cualquier cantidad</option>
              <option value="1">1+ Habitaciones</option>
              <option value="2">2+ Habitaciones</option>
              <option value="3">3+ Habitaciones</option>
              <option value="4">4+ Habitaciones</option>
              <option value="5">5+ Habitaciones</option>
            </select>
            <Layers className="absolute left-3.5 top-3 h-4.5 w-4.5 text-zinc-400" />
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-zinc-500">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
            </div>
          </div>
        </div>

        {/* Range Pricing Inputs */}
        <div id="price-range">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-xs font-semibold text-stone-700 tracking-tight">Rango de precio ($ MXN)</label>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {/* Min Price */}
            <div className="relative">
              <input
                id="input-min-price"
                type="number"
                placeholder="Min"
                value={filters.minPrice || ''}
                onChange={(e) => handlePriceChange('minPrice', Number(e.target.value))}
                className="w-full rounded-xl border border-zinc-200 bg-white py-2 pl-7 pr-3 text-xs text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
              />
              <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-400" />
            </div>
            {/* Max Price */}
            <div className="relative">
              <input
                id="input-max-price"
                type="number"
                placeholder="Max"
                value={filters.maxPrice || ''}
                onChange={(e) => handlePriceChange('maxPrice', Number(e.target.value))}
                className="w-full rounded-xl border border-zinc-200 bg-white py-2 pl-7 pr-3 text-xs text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
              />
              <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-400" />
            </div>
          </div>
          <div className="flex justify-between font-mono text-[10px] text-zinc-400 mt-1.5">
            <span>{filters.operation === 'renta' ? 'Renta típica: $1k - $6k+' : 'Venta típica: $200k - ' + (filters.maxPrice ? `$${(filters.maxPrice / 1000000).toFixed(1)}M` : '$5M+')}</span>
          </div>
        </div>

        {/* Sort Dropdown */}
        <div id="sort-group">
          <label className="block text-xs font-semibold text-stone-700 tracking-tight mb-2">Ordenar por</label>
          <div className="relative">
            <select
              id="select-sort"
              value={filters.sortBy}
              onChange={handleSortChange}
              className="w-full appearance-none rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-10 text-sm text-stone-900 focus:border-stone-900 focus:ring-1 focus:ring-stone-900 focus:outline-none transition-colors"
            >
              <option value="recent">Más recientes</option>
              <option value="price-asc">Precio: de menor a mayor</option>
              <option value="price-desc">Precio: de mayor a menor</option>
              <option value="area-desc">Superficie: de mayor a menor</option>
            </select>
            <ArrowUpDown className="absolute left-3.5 top-3 h-4.5 w-4.5 text-zinc-400" />
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-zinc-500">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
            </div>
          </div>
        </div>

        {/* Clear Filters Button */}
        <div className="pt-2">
          <button
            id="btn-clear-filters"
            onClick={onClear}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-stone-50 py-2.5 font-sans text-xs font-semibold text-stone-700 hover:bg-stone-100 hover:text-stone-900 transition-all active:scale-97 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Restablecer Filtros</span>
          </button>
        </div>
      </div>
    </div>
  );
};
