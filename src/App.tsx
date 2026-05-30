import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Filters } from './components/Filters';
import { PropertyCard } from './components/PropertyCard';
import { PropertyDetail } from './components/PropertyDetail';
import { PropertyForm } from './components/PropertyForm';
import { Breadcrumb } from './components/Breadcrumb';
import { AdminPanel } from './components/AdminPanel';
import { Property, PropertyFilter, Lead } from './types';
import { INITIAL_PROPERTIES, INITIAL_LEADS } from './data';
import { Home, Compass, Map, UserCheck, Heart, Sparkles, Building, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LOCAL_STORAGE_KEY_PROPS = 'valeria-domus-properties';
const LOCAL_STORAGE_KEY_FAVS = 'valeria-domus-favorites';

const DEFAULT_FILTERS: PropertyFilter = {
  searchQuery: '',
  city: 'Todas',
  maxPrice: 0,
  minPrice: 0,
  bedrooms: 'todos',
  type: 'todos',
  operation: 'todos',
  sortBy: 'recent',
};

export default function App() {
  // Load properties from localStorage if they exist, or use INITIAL_PROPERTIES
  const [properties, setProperties] = useState<Property[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PROPS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing saved properties:', e);
      }
    }
    return INITIAL_PROPERTIES;
  });

  // Load favorites from localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_FAVS);
    return saved ? JSON.parse(saved) : [];
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('valeria-domus-leads');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing saved leads:', e);
      }
    }
    return INITIAL_LEADS;
  });

  const [currentTab, setCurrentTab] = useState<'explore' | 'favorites' | 'create' | 'admin'>('explore');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [filters, setFilters] = useState<PropertyFilter>(DEFAULT_FILTERS);

  // Sync properties to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_PROPS, JSON.stringify(properties));
  }, [properties]);

  // Sync favorites to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_FAVS, JSON.stringify(favorites));
  }, [favorites]);

  // Sync leads to localStorage
  useEffect(() => {
    localStorage.setItem('valeria-domus-leads', JSON.stringify(leads));
  }, [leads]);

  const handleToggleFavorite = (propertyId: string, event?: React.MouseEvent) => {
    if (event) {
      event.stopPropagation(); // prevent card click
    }
    setFavorites((prev) => {
      if (prev.includes(propertyId)) {
        return prev.filter((id) => id !== propertyId);
      } else {
        return [...prev, propertyId];
      }
    });
  };

  const handleAddProperty = (newProperty: Property) => {
    setProperties((prev) => [newProperty, ...prev]);
  };

  const handleClearFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  // Get selected property
  const selectedProperty = properties.find((p) => p.id === selectedPropertyId);

  // Filtered Properties Computation
  const filteredProperties = properties.filter((prop) => {
    // 1. Text Search query (matches title, description, city, neighborhood, features, etc)
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase().trim();
      const matchTitle = prop.title.toLowerCase().includes(query);
      const matchDesc = prop.description.toLowerCase().includes(query);
      const matchCity = prop.location.city.toLowerCase().includes(query);
      const matchNeighborhood = prop.location.neighborhood.toLowerCase().includes(query);
      const matchFeatures = prop.features.some((f) => f.toLowerCase().includes(query));
      const matchType = prop.type.toLowerCase().includes(query);

      if (!matchTitle && !matchDesc && !matchCity && !matchNeighborhood && !matchFeatures && !matchType) {
        return false;
      }
    }

    // 2. City Filter
    if (filters.city !== 'Todas' && prop.location.city !== filters.city) {
      return false;
    }

    // 3. Property Type Filter
    if (filters.type !== 'todos' && prop.type !== filters.type) {
      return false;
    }

    // 4. Operation Filter (renta / venta)
    if (filters.operation !== 'todos' && prop.operation !== filters.operation) {
      return false;
    }

    // 5. Bedrooms Filter (e.g. 2+ means bedrooms >= 2)
    if (filters.bedrooms !== 'todos') {
      const minBeds = parseInt(filters.bedrooms);
      if (prop.bedrooms < minBeds) {
        return false;
      }
    }

    // 6. Min Price Filter
    if (filters.minPrice > 0 && prop.price < filters.minPrice) {
      return false;
    }

    // 7. Max Price Filter
    if (filters.maxPrice > 0 && prop.price > filters.maxPrice) {
      return false;
    }

    return true;
  });

  // Sort Filtered Properties
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    if (filters.sortBy === 'price-asc') {
      return a.price - b.price;
    }
    if (filters.sortBy === 'price-desc') {
      return b.price - a.price;
    }
    if (filters.sortBy === 'area-desc') {
      return b.area - a.area;
    }
    // 'recent' sorts custom ones first or standard placement
    return 0; // maintain filtered order (latest added are placed first)
  });

  // Favorite Items only
  const favoritesProperties = sortedProperties.filter((p) => favorites.includes(p.id));

  // Count favorites across entire app list
  const totalFavsCount = favorites.length;

  // Let's scroll browser window back to top when selecting tab or choosing property
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab, selectedPropertyId]);

  return (
    <div id="app-root-container" className="min-h-screen bg-stone-50/40 text-stone-900 flex flex-col selection:bg-amber-140 selection:text-amber-900">
      {/* Header */}
      <Header
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          setSelectedPropertyId(null); // clear detail view on tab switch
        }}
        favoritesCount={totalFavsCount}
      />

      {/* Main Content Area */}
      <main id="app-main-content" className="flex-grow">
        {/* Dynamic Navigation Breadcrumb */}
        <Breadcrumb
          currentTab={currentTab}
          setCurrentTab={(tab) => {
            setCurrentTab(tab);
            setSelectedPropertyId(null);
          }}
          selectedProperty={selectedProperty}
          onBackToList={() => setSelectedPropertyId(null)}
        />

        <AnimatePresence mode="wait">
          {/* 1. Explore Tab View */}
          {currentTab === 'explore' && (
            <motion.div
              key="explore-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {selectedPropertyId && selectedProperty ? (
                // Property Detail View nested inside Explore Tab to maintain back flow
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                  <PropertyDetail
                    property={selectedProperty}
                    isFavorite={favorites.includes(selectedProperty.id)}
                    onToggleFavorite={(id) => handleToggleFavorite(id)}
                    onBack={() => setSelectedPropertyId(null)}
                  />
                </div>
              ) : (
                // Exploration Dashboard Grid
                <>
                  {/* Premium Brand Hero section banner */}
                  <section id="hero-banner" className="relative overflow-hidden border-b border-zinc-100 bg-white py-14 sm:py-18">
                    <div className="absolute inset-x-0 top-0 -z-10 flex transform-gpu justify-center overflow-hidden blur-3xl" aria-hidden="true">
                      <div className="aspect-1155/678 w-[72.1875rem] bg-gradient-to-tr from-amber-200 to-amber-100/30 opacity-30" />
                    </div>

                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
                      <div className="max-w-2xl flex flex-col items-center text-center">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-800">
                          <Compass className="h-3.5 w-3.5" />
                          <span>Red Escogida de Inmuebles</span>
                        </span>
                        <h2 className="mt-4 font-sans text-3xl sm:text-5xl font-black tracking-tight text-stone-900 leading-[1.12]">
                          Encuentra el hogar que <br />
                          <span className="text-amber-700 font-serif italic font-normal">inspira tu forma de vivir</span>
                        </h2>
                        <p className="mt-4 font-sans text-sm sm:text-base text-zinc-500 leading-relaxed max-w-lg mx-auto">
                          Explora nuestra selecta cartera de propiedades de autor en Madrid, Barcelona, Marbella e Ibiza. Filtradas exhaustivamente para los gustos más exigentes.
                        </p>
                      </div>

                      {/* Micro KPI indicators */}
                      <div className="mt-10 grid grid-cols-2 gap-4 max-w-md sm:flex sm:gap-8 border-t border-zinc-100 pt-8 text-center justify-center">
                        <div className="text-center">
                          <p className="font-sans text-2xl font-extrabold text-stone-900">100%</p>
                          <p className="font-sans text-[10px] text-zinc-400 uppercase tracking-wider mt-0.5">Auditoría Legal</p>
                        </div>
                        <div className="text-center">
                          <p className="font-sans text-2xl font-extrabold text-stone-900">4.9★</p>
                          <p className="font-sans text-[10px] text-zinc-400 uppercase tracking-wider mt-0.5">Satisfacción Cliente</p>
                        </div>
                        <div className="text-center">
                          <p className="font-sans text-2xl font-extrabold text-stone-900">24/7</p>
                          <p className="font-sans text-[10px] text-zinc-400 uppercase tracking-wider mt-0.5">Atención Exclusiva</p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Discovery Grid with side filters */}
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
                    <div className="grid gap-8 lg:grid-cols-12">
                      {/* Interactive filters sidebar panel - Span 3/12 */}
                      <div className="lg:col-span-4 xl:col-span-3">
                        <div className="sticky top-24">
                          <Filters
                            filters={filters}
                            setFilters={setFilters}
                            onClear={handleClearFilters}
                            resultsCount={sortedProperties.length}
                          />
                        </div>
                      </div>

                      {/* Properties results catalog grid - Span 9/12 */}
                      <div className="lg:col-span-8 xl:col-span-9 space-y-6">
                        {sortedProperties.length > 0 ? (
                          <>
                            {/* Summary label details */}
                            <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
                              <span className="font-sans text-xs text-zinc-500">
                                Mostrando <span className="font-bold text-stone-900">{sortedProperties.length}</span> propiedades {filters.city !== 'Todas' ? `en ${filters.city}` : ''}
                              </span>
                              <span className="font-mono text-[10px] uppercase tracking-wide bg-zinc-100/80 px-2 py-1 rounded-md text-stone-600">
                                Filtros Activos
                              </span>
                            </div>

                            {/* Cards Grid */}
                            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                              {sortedProperties.map((property) => (
                                <div key={property.id} className="h-full">
                                  <PropertyCard
                                    property={property}
                                    isFavorite={favorites.includes(property.id)}
                                    onToggleFavorite={(id, e) => handleToggleFavorite(id, e)}
                                    onSelect={() => setSelectedPropertyId(property.id)}
                                  />
                                </div>
                              ))}
                            </div>
                          </>
                        ) : (
                          // No results state
                          <div className="rounded-2xl border border-dashed border-zinc-200 bg-white py-16 text-center space-y-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 mx-auto">
                              <Map className="h-5.5 w-5.5" />
                            </div>
                            <div className="space-y-1">
                              <h3 className="font-sans text-base font-bold text-stone-900">Ningún inmueble coincide</h3>
                              <p className="font-sans text-xs text-zinc-500 max-w-sm mx-auto">
                                No pudimos encontrar propiedades con los filtros seleccionados. Intente ampliar el rango de precio o cambiar la ciudad de destino.
                              </p>
                            </div>
                            <button
                              id="btn-no-results-reset"
                              onClick={handleClearFilters}
                              className="rounded-xl bg-stone-900 px-4.5 py-2 font-sans text-xs font-semibold text-white shadow-md active:scale-97 transition-all hover:bg-stone-850 cursor-pointer"
                            >
                              Ver Todo el Catálogo
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* 2. Favorites Tab View */}
          {currentTab === 'favorites' && (
            <motion.div
              key="favorites-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8"
            >
              {/* Header Title */}
              <div className="border-b border-zinc-100 pb-5 mb-8">
                <span className="inline-flex items-center gap-1 rounded-full bg-red-500/10 px-2.5 py-0.5 text-[10px] font-bold text-red-700 uppercase tracking-wider">
                  Mi Selección
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-stone-900 tracking-tight">Propiedades Guardadas ({favorites.length})</h2>
                <p className="font-sans text-sm text-zinc-500 mt-1">
                  Tu bloc de opciones preferidas. Puedes revisarlas en paralelo o contactar a nuestros agentes comerciales en un solo clic.
                </p>
              </div>

              {selectedPropertyId && selectedProperty ? (
                // Property Detail View inside Favorites Tab
                <PropertyDetail
                  property={selectedProperty}
                  isFavorite={favorites.includes(selectedProperty.id)}
                  onToggleFavorite={(id) => handleToggleFavorite(id)}
                  onBack={() => setSelectedPropertyId(null)}
                />
              ) : favoritesProperties.length > 0 ? (
                // Favorited properties list grid
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {favoritesProperties.map((property) => (
                    <div key={property.id}>
                      <PropertyCard
                        property={property}
                        isFavorite={true}
                        onToggleFavorite={(id, e) => handleToggleFavorite(id, e)}
                        onSelect={() => setSelectedPropertyId(property.id)}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                // No Favorites placeholder template
                <div className="rounded-2xl border border-dashed border-zinc-200 bg-white py-16 text-center space-y-4 max-w-md mx-auto">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-600 mx-auto">
                    <Heart className="h-5.5 w-5.5 fill-red-500 text-red-500" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-sans text-base font-bold text-stone-900">Sin favoritos guardados</h3>
                    <p className="font-sans text-xs text-zinc-500 max-w-xs mx-auto px-4">
                      Pulsa el botón de corazón en las tarjetas de cualquier propiedad de la sección de exploración para armar tu selección personalizada.
                    </p>
                  </div>
                  <button
                    id="btn-favorites-search"
                    onClick={() => setCurrentTab('explore')}
                    className="rounded-xl bg-stone-900 px-4.5 py-2 font-sans text-xs font-semibold text-white shadow-md active:scale-97 transition-all hover:bg-stone-850 cursor-pointer"
                  >
                    Buscar propiedades
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* 3. Create / Sell Property Tab View */}
          {currentTab === 'create' && (
            <motion.div
              key="create-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8"
            >
              <PropertyForm
                onAddProperty={handleAddProperty}
                setCurrentTab={setCurrentTab}
              />
            </motion.div>
          )}

          {/* 4. Administrator Panel Tab View */}
          {currentTab === 'admin' && (
            <motion.div
              key="admin-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AdminPanel
                properties={properties}
                onUpdateProperties={setProperties}
                leads={leads}
                onUpdateLeads={setLeads}
                onViewPropertyDetail={(id) => {
                  setSelectedPropertyId(id);
                  setCurrentTab('explore');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer view aesthetic indicator */}
      <footer id="app-footer" className="mt-12 bg-white border-t border-zinc-100 py-8 text-center text-zinc-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-2">
          <div className="text-stone-800 font-bold tracking-wider text-xs">JONNY <span className="text-amber-600 font-medium">PROPIEDADES</span></div>
          <p className="font-sans text-[11px] leading-relaxed max-w-md mx-auto">
            © 2026 Jonny Propiedades Inmobiliaria de Autor S.L. Todos los derechos reservados. Registrado en el consejo general de colegios Oficiales de Agentes de la Propiedad Inmobiliaria (A.P.I.).
          </p>
        </div>
      </footer>
    </div>
  );
}
