import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Property } from '../types';

interface BreadcrumbProps {
  currentTab: 'explore' | 'favorites' | 'create' | 'admin';
  setCurrentTab: (tab: 'explore' | 'favorites' | 'create' | 'admin') => void;
  selectedProperty: Property | undefined;
  onBackToList: () => void;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  currentTab,
  setCurrentTab,
  selectedProperty,
  onBackToList,
}) => {
  const getTabLabel = () => {
    switch (currentTab) {
      case 'explore':
        return 'Explorar Propiedades';
      case 'favorites':
        return 'Favoritos';
      case 'create':
        return 'Publicar Propiedad';
      case 'admin':
        return 'Planel de Administración';
      default:
        return '';
    }
  };

  return (
    <div id="breadcrumb-container" className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="flex items-center space-x-1.5 font-sans text-xs font-medium text-stone-500">
        {/* Home Link */}
        <button
          onClick={() => {
            setCurrentTab('explore');
            onBackToList();
          }}
          className="flex items-center gap-1 hover:text-stone-900 transition-colors cursor-pointer"
        >
          <Home className="h-3.5 w-3.5 text-stone-400" />
          <span>Inicio</span>
        </button>

        {/* Level 1: Tab name */}
        <ChevronRight className="h-3.5 w-3.5 text-stone-300" />
        
        {selectedProperty ? (
          <button
            onClick={onBackToList}
            className="hover:text-stone-900 transition-colors cursor-pointer"
          >
            {getTabLabel()}
          </button>
        ) : (
          <span className="text-stone-800 font-semibold select-none">
            {getTabLabel()}
          </span>
        )}

        {/* Level 2: Property details (only if selectedProperty is set) */}
        {selectedProperty && (
          <>
            <ChevronRight className="h-3.5 w-3.5 text-stone-300 pointer-events-none" />
            <span className="text-stone-400 hidden sm:inline select-none">
              {selectedProperty.location.neighborhood || selectedProperty.location.city}
            </span>
            <span className="text-stone-400 hidden sm:inline select-none">/</span>
            <span className="text-stone-800 font-semibold truncate max-w-[180px] sm:max-w-xs select-none">
              {selectedProperty.title}
            </span>
          </>
        )}
      </nav>
      {/* Accent yellow/amber divider line requested by the user */}
      <div className="h-[2px] w-full bg-amber-500 mt-3.5 rounded-full" />
    </div>
  );
};
