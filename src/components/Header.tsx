import React from 'react';
import { Home, Heart, PlusCircle, Search, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  currentTab: 'explore' | 'favorites' | 'create' | 'admin';
  setCurrentTab: (tab: 'explore' | 'favorites' | 'create' | 'admin') => void;
  favoritesCount: number;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setCurrentTab, favoritesCount }) => {
  return (
    <header id="app-header" className="sticky top-0 z-50 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div 
          id="header-logo"
          className="flex cursor-pointer items-center gap-2.5 transition-opacity hover:opacity-90"
          onClick={() => setCurrentTab('explore')}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-stone-900 to-stone-800 text-amber-500 shadow-md">
            <Home className="h-5.5 w-5.5" />
          </div>
          <div>
            <h1 className="font-sans text-xl font-bold tracking-tight text-stone-900">
              JONNY <span className="text-amber-600 font-medium">PROPIEDADES</span>
            </h1>
            <p className="font-mono text-[9px] tracking-widest text-zinc-400 capitalize">Inmobiliaria de Autor</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav id="header-nav" className="flex items-center gap-1 sm:gap-2">
          <button
            id="tab-btn-explore"
            onClick={() => setCurrentTab('explore')}
            className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 font-sans text-sm font-medium transition-all duration-200 ${
              currentTab === 'explore'
                ? 'text-stone-950'
                : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'
            }`}
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Explorar propiedades</span>
            <span className="sm:hidden">Explorar</span>
            {currentTab === 'explore' && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-amber-600"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>

          <button
            id="tab-btn-favorites"
            onClick={() => setCurrentTab('favorites')}
            className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 font-sans text-sm font-medium transition-all duration-200 ${
              currentTab === 'favorites'
                ? 'text-stone-950'
                : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'
            }`}
          >
            <div className="relative">
              <Heart className={`h-4 w-4 ${currentTab === 'favorites' ? 'fill-red-500 text-red-500' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 font-mono text-[9px] font-bold text-white ring-2 ring-white">
                  {favoritesCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">Mis favoritos</span>
            <span className="sm:hidden">Favoritos</span>
            {currentTab === 'favorites' && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-amber-600"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>

          <button
            id="tab-btn-create"
            onClick={() => setCurrentTab('create')}
            className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 font-sans text-sm font-medium transition-all duration-200 ${
              currentTab === 'create'
                ? 'text-stone-955'
                : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'
            }`}
          >
            <PlusCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Publicar propiedad</span>
            <span className="sm:hidden">Publicar</span>
            {currentTab === 'create' && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-amber-600"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>

          <button
            id="tab-btn-admin"
            onClick={() => setCurrentTab('admin')}
            className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 font-sans text-sm font-medium transition-all duration-200 ${
              currentTab === 'admin'
                ? 'text-stone-950 font-semibold bg-amber-500/10 text-amber-900'
                : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'
            }`}
          >
            <ShieldCheck className="h-4 w-4 text-amber-600" />
            <span className="hidden lg:inline">Administración</span>
            <span className="lg:hidden">Admin</span>
            {currentTab === 'admin' && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-amber-600"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        </nav>


      </div>
    </header>
  );
};
