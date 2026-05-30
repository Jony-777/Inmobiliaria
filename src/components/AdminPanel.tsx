import React, { useState, useEffect } from 'react';
import { 
  Building, 
  TrendingUp, 
  DollarSign, 
  Percent, 
  Trash2, 
  Star, 
  Mail, 
  Phone, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  MapPin, 
  Eye, 
  Edit3, 
  Shield, 
  Inbox, 
  Search,
  Filter,
  Check,
  AlertCircle,
  Calculator,
  RefreshCw,
  Plus,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { Property, Lead } from '../types';
import { INITIAL_PROPERTIES, INITIAL_LEADS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface AdminPanelProps {
  properties: Property[];
  onUpdateProperties: (updated: Property[]) => void;
  leads: Lead[];
  onUpdateLeads: (updated: Lead[]) => void;
  onViewPropertyDetail: (id: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  properties,
  onUpdateProperties,
  leads,
  onUpdateLeads,
  onViewPropertyDetail,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'dashboard' | 'properties' | 'leads'>('dashboard');
  
  // State for search and filter in Admin views
  const [propSearch, setPropSearch] = useState('');
  const [propOperationFilter, setPropOperationFilter] = useState<'todos' | 'venta' | 'renta'>('todos');
  const [propTypeFilter, setPropTypeFilter] = useState<string>('todos');
  const [leadStatusFilter, setLeadStatusFilter] = useState<'todos' | 'nuevo' | 'contactado' | 'descartado'>('todos');
  
  // State for live pricing edit
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [tempPriceValue, setTempPriceValue] = useState<string>('');

  // Interactive Commission Simulation state
  const [saleCommissionRate, setSaleCommissionRate] = useState<number>(3.5); // 3.5% default
  const [rentCommissionMonths, setRentCommissionMonths] = useState<number>(1); // 1 month of rent default

  // Temporary Notification Toast state
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const showNotice = (msg: string, type: 'success' | 'info' | 'error') => {
    setNotification({ message: msg, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Helper generators for Jonny Admin testing & mock trials
  const handleAddSampleProperty = () => {
    const marbellaVillas = [
      {
        id: `prop-marbella-${Date.now().toString().slice(-4)}`,
        title: 'Villa Zafiro en La Zagaleta',
        description: 'Una pieza maestra arquitectónica contemporánea con vistas panorámicas de 360 grados al Mar Mediterráneo, África y Gibraltar. Situada en la urbanización más exclusiva de Europa.',
        price: 8900005,
        location: {
          city: 'Marbella',
          neighborhood: 'La Zagaleta',
          address: 'Avenida de las Colinas, S/N'
        },
        type: 'villa' as const,
        operation: 'venta' as const,
        bedrooms: 6,
        bathrooms: 8,
        area: 1250,
        images: [
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'
        ],
        features: ['Piscina Infinita', 'Seguridad 24/7', 'Cine Dolby Atmos', 'Spa Privado', 'Domótica Savant', 'Helipuerto Privado'],
        agent: {
          name: 'Jonny',
          phone: '+34 910 200 300',
          email: 'contacto@jonnypropiedades.es',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
          rating: 4.9
        },
        yearBuilt: 2025,
        featured: true
      },
      {
        id: `prop-mallorca-${Date.now().toString().slice(-4)}`,
        title: 'Ático Fusión en Puerto de Andratx',
        description: 'Impresionante ático dúplex de diseño minimalista alemán en primera línea de acantilado. Terraza solárium masiva con jacuzzi con desborde hacia el golfo y muelle privado.',
        price: 3450000,
        location: {
          city: 'Mallorca',
          neighborhood: 'Puerto de Andratx',
          address: 'Cala Llamp, Bloque B'
        },
        type: 'penthouse' as const,
        operation: 'venta' as const,
        bedrooms: 3,
        bathrooms: 3,
        area: 320,
        images: [
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
        ],
        features: ['Jacuzzi Solárium', 'Primera línea', 'Vistas al Puerto', 'Ascensor Privado', 'Garaje Subterráneo'],
        agent: {
          name: 'Jonny',
          phone: '+34 910 200 300',
          email: 'contacto@jonnypropiedades.es',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80',
          rating: 4.8
        },
        yearBuilt: 2024,
        featured: true
      },
      {
        id: `prop-loft-${Date.now().toString().slice(-4)}`,
        title: 'Loft Industrial Creativo en Poblenou',
        description: 'Antiguamente una tejedora del siglo XIX transformada hoy en un loft residencial prémium de doble altura con grandes ventanales de hierro forjado, techos de bovedilla catalana y patio ajardinado.',
        price: 4350,
        location: {
          city: 'Barcelona',
          neighborhood: 'Poblenou',
          address: 'Carrer de Llull, 142'
        },
        type: 'loft' as const,
        operation: 'renta' as const,
        bedrooms: 2,
        bathrooms: 2,
        area: 180,
        images: [
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
        ],
        features: ['Patio Privado', 'Techo Doble Altura', 'Suelos de Microcemento', 'Cocina Loft', 'Calefacción Industrial'],
        agent: {
          name: 'Jonny',
          phone: '+34 910 200 300',
          email: 'contacto@jonnypropiedades.es',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
          rating: 4.9
        },
        yearBuilt: 2023,
        featured: false
      }
    ];

    const randomPick = JSON.parse(JSON.stringify(marbellaVillas[Math.floor(Math.random() * marbellaVillas.length)]));
    randomPick.id = `prop-${randomPick.type}-${Date.now().toString().slice(-4)}`;
    
    // Insert into state
    onUpdateProperties([randomPick, ...properties]);
    showNotice(`¡Propiedad de autor "${randomPick.title}" agregada al catálogo!`, 'success');
  };

  const handleAddSampleLead = () => {
    if (properties.length === 0) {
      showNotice('No hay propiedades en el catálogo para asociar el prospecto.', 'error');
      return;
    }
    
    const sampleInquiries = [
      {
        name: 'Carlos Mendoza',
        email: 'carlos.mendoza.b@gmail.com',
        phone: '+34 688 922 100',
        message: '¡Buenos días! Quería consultar por la disponibilidad para agendar una visita virtual o presencial lo antes posible. Quedo atento a su respuesta, un saludo.',
        preferredDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      },
      {
        name: 'Sophie Dubois',
        email: 'sophie.d@luxury-france.cz',
        phone: '+33 6 1234 5678',
        message: 'Hello, is this modern property available for seasonal rental starting direct this winter? Our private firm wishes to arrange a secure contract for our partners.',
        preferredDate: ''
      },
      {
        name: 'Alejandro Sanz de Ayala',
        email: 'sanz.ayala@inversiones-patria.es',
        phone: '+34 722 300 450',
        message: 'Hola equipo de Jonny Propiedades, sigo su catálogo desde hace tiempo. Estoy sumamente interesado en este inmueble para mi cartera patrimonial familiar. ¿Me pueden facilitar la nota simple?',
        preferredDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      }
    ];

    const randomLeadData = sampleInquiries[Math.floor(Math.random() * sampleInquiries.length)];
    const randomProperty = properties[Math.floor(Math.random() * properties.length)];

    const newLead: Lead = {
      id: `lead-sim-${Date.now()}`,
      propertyId: randomProperty.id,
      propertyTitle: randomProperty.title,
      name: randomLeadData.name,
      email: randomLeadData.email,
      phone: randomLeadData.phone,
      message: randomLeadData.message,
      preferredDate: randomLeadData.preferredDate,
      dateCreated: new Date().toISOString(),
      status: 'nuevo'
    };

    onUpdateLeads([newLead, ...leads]);
    showNotice(`¡Mensaje simulado del prospecto "${randomLeadData.name}" recibido!`, 'success');
  };

  const handleResetCatalog = () => {
    if (confirm('¿Desea restaurar el catálogo inmobiliario y la bandeja de prospectos a los valores originales de Jonny Propiedades?')) {
      onUpdateProperties(INITIAL_PROPERTIES);
      onUpdateLeads(INITIAL_LEADS);
      showNotice('Sistemas restaurados correctamente a valores por defecto.', 'info');
    }
  };

  // 1. Calculate dashboard metrics
  const totalProperties = properties.length;
  const totalValuation = properties.reduce((acc, curr) => acc + (curr.operation === 'venta' ? curr.price : 0), 0);
  const averageSalePrice = properties.filter(p => p.operation === 'venta').length > 0 
    ? Math.round(totalValuation / properties.filter(p => p.operation === 'venta').length) 
    : 0;

  const rentCount = properties.filter(p => p.operation === 'renta').length;
  const saleCount = properties.filter(p => p.operation === 'venta').length;
  
  const propertiesByType = properties.reduce((acc, curr) => {
    acc[curr.type] = (acc[curr.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // 2. Property actions
  const toggleFeatured = (id: string) => {
    const updated = properties.map(p => {
      if (p.id === id) {
        return { ...p, featured: !p.featured };
      }
      return p;
    });
    onUpdateProperties(updated);
  };

  const deleteProperty = (id: string) => {
    if (confirm('¿Está seguro de que desea eliminar permanentemente esta propiedad de la plataforma?')) {
      const updated = properties.filter(p => p.id !== id);
      onUpdateProperties(updated);
    }
  };

  const startEditingPrice = (property: Property) => {
    setEditingPriceId(property.id);
    setTempPriceValue(property.price.toString());
  };

  const saveEditedPrice = (id: string) => {
    const parsed = parseInt(tempPriceValue);
    if (isNaN(parsed) || parsed <= 0) {
      alert('Por favor ingrese un precio numérico válido.');
      return;
    }
    const updated = properties.map(p => {
      if (p.id === id) {
        return { ...p, price: parsed };
      }
      return p;
    });
    onUpdateProperties(updated);
    setEditingPriceId(null);
  };

  // 3. Lead Actions
  const updateLeadStatus = (leadId: string, status: 'nuevo' | 'contactado' | 'descartado') => {
    const updated = leads.map(l => {
      if (l.id === leadId) {
        return { ...l, status };
      }
      return l;
    });
    onUpdateLeads(updated);
  };

  const deleteLead = (leadId: string) => {
    if (confirm('¿Desea eliminar este mensaje de contacto permanentemente?')) {
      const updated = leads.filter(l => l.id !== leadId);
      onUpdateLeads(updated);
    }
  };

  // Filters
  const filteredProperties = properties.filter(p => {
    const matchesSearch = 
      p.title.toLowerCase().includes(propSearch.toLowerCase()) ||
      p.location.city.toLowerCase().includes(propSearch.toLowerCase()) ||
      p.location.neighborhood.toLowerCase().includes(propSearch.toLowerCase()) ||
      p.id.toLowerCase().includes(propSearch.toLowerCase());
    
    const matchesOperation = propOperationFilter === 'todos' || p.operation === propOperationFilter;
    const matchesType = propTypeFilter === 'todos' || p.type === propTypeFilter;
    
    return matchesSearch && matchesOperation && matchesType;
  });

  const filteredLeads = leads.filter(l => {
    if (leadStatusFilter === 'todos') return true;
    return l.status === leadStatusFilter;
  });

  const getLocalizedType = (type: string) => {
    switch (type) {
      case 'casa': return 'Casa';
      case 'departamento': return 'Departamento';
      case 'villa': return 'Villa';
      case 'penthouse': return 'Penthouse / Ático';
      case 'loft': return 'Loft';
      default: return type;
    }
  };

  return (
    <div id="admin-panel-container" className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 font-sans relative">
      
      {/* Dynamic Toast Messages */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className={`fixed top-6 right-6 z-50 max-w-sm rounded-2xl border p-4 shadow-xl flex items-start gap-3 backdrop-blur-md transition-all ${
              notification.type === 'success'
                ? 'bg-emerald-900/90 border-emerald-500 text-emerald-100'
                : notification.type === 'error'
                ? 'bg-rose-900/90 border-rose-500 text-rose-100'
                : 'bg-stone-900/90 border-stone-700 text-stone-100'
            }`}
          >
            <div className="flex-shrink-0 mt-0.5">
              {notification.type === 'success' && <CheckCircle className="h-5 w-5 text-emerald-400" />}
              {notification.type === 'error' && <AlertCircle className="h-5 w-5 text-rose-400" />}
              {notification.type === 'info' && <Sparkles className="h-5 w-5 text-amber-400" />}
            </div>
            <div className="flex-grow">
              <p className="text-xs font-bold leading-tight uppercase tracking-wider mb-0.5">
                {notification.type === 'success' ? 'Éxito' : notification.type === 'error' ? 'Aviso' : 'Información'}
              </p>
              <p className="text-[11px] opacity-90 leading-relaxed font-sans">{notification.message}</p>
            </div>
            <button 
              onClick={() => setNotification(null)}
              className="text-white/40 hover:text-white/80 transition-colors p-0.5 rounded cursor-pointer"
            >
              <XCircle className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Top Welcome Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white rounded-2xl border border-zinc-150 p-6 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-amber-500 text-stone-950 font-bold text-[10px]">A</span>
            <span className="font-mono text-[10px] tracking-widest text-zinc-400 font-bold uppercase">Área Reservada</span>
          </div>
          <h2 className="mt-1 text-2xl font-black text-stone-900 tracking-tight">Panel de Control Administrativo</h2>
          <p className="font-sans text-xs text-zinc-500 mt-1 max-w-xl">
            Bienvenido al gestor centralizado de Jonny Propiedades. Aquí puede administrar el catálogo inmobiliario, vigilar auditorías legales y atender solicitudes de visitas recibidas en tiempo real.
          </p>
        </div>
        
        {/* Statistics Pill */}
        <div className="flex items-center gap-3 bg-stone-50 px-4 py-3 rounded-xl border border-stone-100">
          <Shield className="h-5 w-5 text-amber-600" />
          <div className="text-left">
            <p className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-400">Rol Activo</p>
            <p className="text-xs font-bold text-stone-900">Administrador Global</p>
          </div>
        </div>
      </div>

      {/* Admin Tab Navigation */}
      <div className="flex space-x-1.5 bg-zinc-100/70 p-1.5 rounded-xl mt-6 max-w-md">
        <button
          onClick={() => setActiveSubTab('dashboard')}
          className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'dashboard'
              ? 'bg-white text-stone-900 shadow-xs ring-1 ring-black/5'
              : 'text-zinc-500 hover:text-stone-800'
          }`}
        >
          <TrendingUp className="h-3.5 w-3.5" />
          <span>Estadísticas</span>
        </button>
        <button
          onClick={() => setActiveSubTab('properties')}
          className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'properties'
              ? 'bg-white text-stone-900 shadow-xs ring-1 ring-black/5'
              : 'text-zinc-500 hover:text-stone-800'
          }`}
        >
          <Building className="h-3.5 w-3.5" />
          <span>Propiedades ({properties.length})</span>
        </button>
        <button
          onClick={() => setActiveSubTab('leads')}
          className={`relative flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'leads'
              ? 'bg-white text-stone-900 shadow-xs ring-1 ring-black/5'
              : 'text-zinc-500 hover:text-stone-800'
          }`}
        >
          <Inbox className="h-3.5 w-3.5" />
          <span>Prospectos Inbox</span>
          {leads.filter(l => l.status === 'nuevo').length > 0 && (
            <span className="absolute -top-1 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-stone-950 font-mono">
              {leads.filter(l => l.status === 'nuevo').length}
            </span>
          )}
        </button>
      </div>

      {/* Main Admin Contents */}
      <div className="mt-8">
        
        {/* SUBTAB 1: DASHBOARD METRICS */}
        {activeSubTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in">
            {/* KPI Cards Bento Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              
              {/* Total Listings Card */}
              <div className="bg-white rounded-2xl border border-zinc-150 p-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold">Inmuebles Activos</p>
                  <p className="mt-1 w-full text-2xl font-black text-stone-900">{totalProperties}</p>
                  <p className="text-[10px] text-zinc-500 mt-1">Listo para búsquedas en la web</p>
                </div>
                <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Building className="h-6 w-6" />
                </div>
              </div>

              {/* Total Valuation Card */}
              <div className="bg-white rounded-2xl border border-zinc-150 p-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold">Cartera de Ventas Valuada</p>
                  <p className="mt-1 text-2xl font-black text-stone-900">
                    ${totalValuation.toLocaleString('es-MX')}
                  </p>
                  <p className="text-[10px] text-zinc-500 mt-1">Excluye propiedades en arriendo</p>
                </div>
                <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <DollarSign className="h-6 w-6" />
                </div>
              </div>

              {/* Average Sale Price Card */}
              <div className="bg-white rounded-2xl border border-zinc-150 p-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold">Valor Promedio de Venta</p>
                  <p className="mt-1 text-2xl font-black text-stone-900">
                    ${averageSalePrice.toLocaleString('es-MX')}
                  </p>
                  <p className="text-[10px] text-zinc-500 mt-1">Ticket promedio gama alta</p>
                </div>
                <div className="h-12 w-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </div>

              {/* Operations mix Card */}
              <div className="bg-white rounded-2xl border border-zinc-150 p-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold">Mezcla Operacional</p>
                  <p className="mt-1 text-2xl font-black text-stone-900">
                    {saleCount}V / {rentCount}R
                  </p>
                  <p className="text-[10px] text-zinc-500 mt-1">
                    {Math.round((saleCount/Math.max(totalProperties, 1))*100)}% Venta · {Math.round((rentCount/Math.max(totalProperties,1))*100)}% Renta
                  </p>
                </div>
                <div className="h-12 w-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                  <Percent className="h-6 w-6" />
                </div>
              </div>

            </div>

            {/* Quick Actions Panel */}
            <div className="bg-gradient-to-r from-amber-500/10 via-stone-50 to-stone-50/25 rounded-2xl border border-amber-500/15 p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="text-left">
                <div className="flex items-center gap-1.5 text-stone-900">
                  <Sparkles className="h-4 w-4 text-amber-600 animate-pulse" />
                  <h4 className="font-sans text-[11px] font-bold tracking-wider uppercase text-stone-850">Simulador de Demostración y Pruebas</h4>
                </div>
                <p className="text-[11px] text-zinc-500 mt-1">
                  Agregue propiedades premium de demostración o simule mensajes de clientes en tiempo real para evaluar el portal.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 w-full md:w-auto">
                <button
                  onClick={handleAddSampleProperty}
                  className="flex-grow md:flex-grow-0 py-2 px-3.5 bg-white hover:bg-stone-50 border border-zinc-200 text-stone-800 text-[11px] font-extrabold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 shadow-2xs"
                >
                  <Plus className="h-3.5 w-3.5 text-amber-550" />
                  <span>Inmueble de Lujo Demo</span>
                </button>
                <button
                  onClick={handleAddSampleLead}
                  className="flex-grow md:flex-grow-0 py-2 px-3.5 bg-white hover:bg-stone-50 border border-zinc-200 text-stone-800 text-[11px] font-extrabold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 shadow-2xs"
                >
                  <Inbox className="h-3.5 w-3.5 text-amber-550" />
                  <span>Simular Mensaje</span>
                </button>
                <button
                  onClick={handleResetCatalog}
                  className="flex-grow md:flex-grow-0 py-2 px-3.5 bg-zinc-50 hover:bg-rose-50/50 border border-zinc-200 hover:border-rose-100 text-stone-600 hover:text-rose-700 text-[11px] font-bold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
                  title="Borrar cambios locales y volver a la base inicial"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-stone-400 hover:text-rose-500" />
                  <span>Restaurar Fábrica</span>
                </button>
              </div>
            </div>

            {/* Middle Section: Visual charts and active leads notification bar */}
            <div className="grid gap-6 lg:grid-cols-12">
              
              {/* Type distribution custom visual block */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-150 p-6">
                <h3 className="font-sans text-sm font-bold text-stone-900 tracking-tight">Distribución por Tipología de Propiedad</h3>
                <p className="font-sans text-xs text-zinc-400 mt-0.5">Representación gráfica de la composición de la cartera</p>
                
                <div className="mt-6 space-y-4">
                  {Object.entries(propertiesByType).map(([type, count]) => {
                    const numCount = Number(count);
                    const percentage = totalProperties > 0 ? Math.round((numCount / totalProperties) * 100) : 0;
                    return (
                      <div key={type} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold text-stone-750">
                          <span className="capitalize">{getLocalizedType(type)}s</span>
                          <span>{count} ({percentage}%)</span>
                        </div>
                        <div className="h-2 w-full bg-stone-100 rounded-full overflow-hidden">
                          <div 
                            className="bg-amber-500 h-full rounded-full transition-all duration-500" 
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Direct links and CRM notifications list */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-zinc-150 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans text-sm font-bold text-stone-900 tracking-tight">Actividad de Contactos Pendientes</h3>
                  <p className="font-sans text-xs text-zinc-400 mt-0.5">Últimas consultas urgentes recibidas</p>

                  <div className="mt-4 space-y-3">
                    {leads.filter(l => l.status === 'nuevo').slice(0, 3).length > 0 ? (
                      leads.filter(l => l.status === 'nuevo').slice(0, 3).map((lead) => (
                        <div 
                          key={lead.id} 
                          className="p-3 bg-amber-500/5 rounded-xl border border-amber-500/10 text-left cursor-pointer hover:bg-amber-500/10 transition-colors"
                          onClick={() => setActiveSubTab('leads')}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-stone-900">{lead.name}</span>
                            <span className="text-[9px] font-mono text-zinc-400">
                              {new Date(lead.dateCreated).toLocaleDateString('es-MX')}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-500 mt-1 truncate">
                            {lead.message}
                          </p>
                          <p className="text-[9px] text-amber-700 font-semibold mt-1 truncate">
                            Asunto: {lead.propertyTitle}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="py-8 text-center bg-stone-50 rounded-xl border border-dashed border-stone-200">
                        <CheckCircle className="h-6.5 w-6.5 text-zinc-300 mx-auto" />
                        <p className="text-xs font-medium text-stone-600 mt-2">¡Todo limpio!</p>
                        <p className="text-[10px] text-zinc-400 mt-0.5">No tiene peticiones nuevas de visitas</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-zinc-100 pt-4 mt-4">
                  <button 
                    onClick={() => setActiveSubTab('leads')}
                    className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Mail className="h-3.5 w-3.5 text-amber-400" />
                    <span>Ver Bandeja de Entrada Completa ({leads.length})</span>
                  </button>
                </div>
              </div>

            </div>

            {/* INTERACTIVE COMMISSION CALCULATOR WIDGET */}
            <div className="bg-white rounded-2xl border border-zinc-150 p-6 flex flex-col gap-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                <div>
                  <div className="flex items-center gap-2 text-stone-900">
                    <Calculator className="h-[17px] w-[17px] text-amber-600" />
                    <h3 className="font-sans text-sm font-bold tracking-tight text-stone-900">Simulador de Honorarios e Ingresos de Agencia</h3>
                  </div>
                  <p className="font-sans text-xs text-zinc-400 mt-1">Gestione y estime las comisiones sobre la cartera completa actual en venta y arriendo.</p>
                </div>
                <div className="flex items-center gap-2 bg-stone-900 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-xs">
                  <span className="text-zinc-400 font-mono text-[10px] uppercase tracking-wider">Ingresos Potenciales Totales:</span>
                  <span className="text-amber-400 font-mono text-xs font-black">
                    ${Math.round(
                      (totalValuation * (saleCommissionRate / 100)) + 
                      (properties.filter(p => p.operation === 'renta').reduce((acc, curr) => acc + curr.price, 0) * rentCommissionMonths)
                    ).toLocaleString('es-MX')}
                  </span>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {/* Sales Section */}
                <div className="p-5 bg-stone-50 rounded-2xl border border-stone-150/60 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center border-b border-zinc-100 pb-3">
                      <span className="text-xs font-bold text-stone-850 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Comisión de Ventas (Promediada)
                      </span>
                      <span className="text-[9px] uppercase font-mono tracking-widest bg-stone-100 text-stone-550 px-1.5 py-0.5 rounded font-extrabold">VENTAS</span>
                    </div>
                    
                    <div className="mt-4 space-y-4">
                      <div>
                        <div className="flex justify-between text-xs font-semibold text-stone-700 mb-2">
                          <span>Ajustar Porcentaje:</span>
                          <span className="font-bold text-emerald-600 font-mono bg-white border border-zinc-200 px-1.5 py-0.5 rounded shadow-2xs">{saleCommissionRate}%</span>
                        </div>
                        <input 
                          type="range" 
                          min="1" 
                          max="8" 
                          step="0.5" 
                          value={saleCommissionRate} 
                          onChange={(e) => setSaleCommissionRate(parseFloat(e.target.value))}
                          className="w-full h-1.5 accent-amber-500 bg-zinc-200 rounded-lg cursor-pointer"
                        />
                        <div className="flex justify-between text-[9px] text-zinc-400 mt-1 bg-stone-100/30 p-1 rounded font-mono">
                          <span>1% Min</span>
                          <span>Estándar 3% a 5%</span>
                          <span>8% Max</span>
                        </div>
                      </div>

                      <div className="border-t border-dashed border-stone-250 pt-3 flex justify-between items-center text-xs text-stone-600">
                        <span>Cartera de Venta:</span>
                        <span className="font-extrabold text-stone-900 font-mono">${totalValuation.toLocaleString('es-MX')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 bg-emerald-50 border border-emerald-100 p-3.5 rounded-xl flex justify-between items-center">
                    <span className="text-xs font-bold text-emerald-800">Corte Neto Proyectado:</span>
                    <span className="text-sm font-black text-emerald-700 font-mono">
                      ${Math.round(totalValuation * (saleCommissionRate / 100)).toLocaleString('es-MX')}
                    </span>
                  </div>
                </div>

                {/* Rentals Section */}
                <div className="p-5 bg-stone-50 rounded-2xl border border-stone-150/60 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center border-b border-zinc-100 pb-3">
                      <span className="text-xs font-bold text-stone-850 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-indigo-500" />
                        Comisión de Renta (Meses de fianza/honorarios)
                      </span>
                      <span className="text-[9px] uppercase font-mono tracking-widest bg-stone-100 text-stone-550 px-1.5 py-0.5 rounded font-extrabold">RENTAS</span>
                    </div>
                    
                    <div className="mt-4 space-y-4">
                      <div>
                        <div className="flex justify-between text-xs font-semibold text-stone-700 mb-2">
                          <span>Honorarios / Ratio:</span>
                          <span className="font-bold text-indigo-600 font-mono bg-white border border-zinc-200 px-1.5 py-0.5 rounded shadow-2xs">{rentCommissionMonths} {rentCommissionMonths === 1 ? 'Mes' : 'Meses'}</span>
                        </div>
                        <input 
                          type="range" 
                          min="0.5" 
                          max="2.5" 
                          step="0.5" 
                          value={rentCommissionMonths} 
                          onChange={(e) => setRentCommissionMonths(parseFloat(e.target.value))}
                          className="w-full h-1.5 accent-amber-500 bg-zinc-200 rounded-lg cursor-pointer"
                        />
                        <div className="flex justify-between text-[9px] text-zinc-400 mt-1 bg-stone-100/30 p-1 rounded font-mono">
                          <span>0.5 Mes</span>
                          <span>Estándar 1 Mes</span>
                          <span>2.5 Meses Max</span>
                        </div>
                      </div>

                      <div className="border-t border-dashed border-stone-250 pt-3 flex justify-between items-center text-xs text-stone-600">
                        <span>Suma mensual de Alquileres:</span>
                        <span className="font-extrabold text-stone-900 font-mono">
                          ${(properties.filter(p => p.operation === 'renta').reduce((acc, curr) => acc + curr.price, 0)).toLocaleString('es-MX')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 bg-indigo-50 border border-indigo-100 p-3.5 rounded-xl flex justify-between items-center">
                    <span className="text-xs font-bold text-indigo-800">Corte Neto Proyectado:</span>
                    <span className="text-sm font-black text-indigo-700 font-mono">
                      ${Math.round(properties.filter(p => p.operation === 'renta').reduce((acc, curr) => acc + curr.price, 0) * rentCommissionMonths).toLocaleString('es-MX')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* SUBTAB 2: PROPERTY CATALOG MANAGER */}
        {activeSubTab === 'properties' && (
          <div className="space-y-4 animate-fade-in">
            {/* Filter and search bar */}
            <div className="grid gap-3 md:grid-cols-12">
              <div className="relative md:col-span-6">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Buscar por título, Ref ID o ciudad..."
                  value={propSearch}
                  onChange={(e) => setPropSearch(e.target.value)}
                  className="w-full bg-white border border-zinc-150 rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-900 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all font-sans"
                />
              </div>

              {/* Operation select */}
              <div className="relative md:col-span-3">
                <div className="flex items-center">
                  <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 h-3.5 w-3.5" />
                  <select
                    value={propOperationFilter}
                    onChange={(e) => setPropOperationFilter(e.target.value as any)}
                    className="w-full bg-white border border-zinc-150 rounded-xl pl-10 pr-8 py-2.5 text-xs text-stone-850 focus:outline-none focus:ring-1 focus:ring-amber-500 appearance-none font-sans font-medium cursor-pointer"
                  >
                    <option value="todos">Todas las Operaciones</option>
                    <option value="venta">Venta de lujo</option>
                    <option value="renta">Arriendo exclusivo</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 h-3.5 w-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Typelogy select */}
              <div className="relative md:col-span-3">
                <div className="flex items-center">
                  <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[13px] text-zinc-400" />
                  <select
                    value={propTypeFilter}
                    onChange={(e) => setPropTypeFilter(e.target.value)}
                    className="w-full bg-white border border-zinc-150 rounded-xl pl-10 pr-8 py-2.5 text-xs text-stone-850 focus:outline-none focus:ring-1 focus:ring-amber-500 appearance-none font-sans font-medium cursor-pointer"
                  >
                    <option value="todos">Todas las Tipologías</option>
                    <option value="casa">Casas</option>
                    <option value="departamento">Departamentos</option>
                    <option value="villa">Villas</option>
                    <option value="penthouse">Penthouses</option>
                    <option value="loft">Lofts</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 h-3.5 w-3.5 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Desktop Table / Mobile grid */}
            {filteredProperties.length > 0 ? (
              <div className="overflow-hidden bg-white border border-zinc-150 rounded-2xl shadow-xs">
                
                {/* Desktop view table layout */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-stone-50 border-b border-zinc-150 font-mono text-[9px] font-extrabold text-zinc-400 uppercase tracking-widest">
                        <th className="py-4 px-6">Foto e Inmueble</th>
                        <th className="py-4 px-6">Ubicación / Tipo</th>
                        <th className="py-4 px-6">Precio de Publicación</th>
                        <th className="py-4 px-6 text-center">Destacado</th>
                        <th className="py-4 px-6 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 text-xs">
                      {filteredProperties.map((prop) => (
                        <tr key={prop.id} className="hover:bg-stone-50/50 transition-colors">
                          
                          {/* Image & Title column */}
                          <td className="py-4 px-6 max-w-sm">
                            <div className="flex items-center gap-3">
                              <img 
                                src={prop.images[0]} 
                                alt={prop.title} 
                                referrerPolicy="no-referrer"
                                className="h-11 w-11 object-cover rounded-lg border border-zinc-150"
                              />
                              <div className="min-w-0">
                                <p className="font-bold text-stone-900 truncate">{prop.title}</p>
                                <p className="font-mono text-[9px] text-zinc-400 mt-0.5 uppercase tracking-wider">REF: {prop.id} · {prop.area} m² · {prop.bedrooms} Hab</p>
                              </div>
                            </div>
                          </td>

                          {/* City and type */}
                          <td className="py-4 px-6">
                            <p className="font-semibold text-stone-850 capitalize">{getLocalizedType(prop.type)}</p>
                            <p className="text-zinc-400 text-[10px] mt-0.5">{prop.location.neighborhood}, {prop.location.city}</p>
                          </td>

                          {/* Price list and inline edit */}
                          <td className="py-4 px-6">
                            {editingPriceId === prop.id ? (
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="number"
                                  value={tempPriceValue}
                                  onChange={(e) => setTempPriceValue(e.target.value)}
                                  className="w-24 border border-zinc-350 rounded-lg p-1 text-xs font-bold text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                                />
                                <span className="text-stone-600 font-bold">$</span>
                                <button 
                                  onClick={() => saveEditedPrice(prop.id)}
                                  className="p-1 text-emerald-600 hover:bg-emerald-50 rounded bg-white border border-emerald-100 active:scale-95"
                                  title="Guardar"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => setEditingPriceId(null)}
                                  className="p-1 text-rose-600 hover:bg-rose-50 rounded bg-white border border-rose-100 active:scale-95"
                                  title="Cancelar"
                                >
                                  <XCircle className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1.5 group">
                                <span className="font-extrabold text-stone-900">
                                  ${prop.price.toLocaleString('es-MX')}
                                </span>
                                <button
                                  onClick={() => {
                                    const updated = properties.map(p => {
                                      if (p.id === prop.id) {
                                        const nextOp = p.operation === 'venta' ? 'renta' : 'venta';
                                        return { ...p, operation: nextOp };
                                      }
                                      return p;
                                    });
                                    onUpdateProperties(updated);
                                    showNotice(`Operación de "${prop.title}" cambiada a ${prop.operation === 'venta' ? 'arriendo' : 'venta'}.`, 'info');
                                  }}
                                  className={`text-[9px] px-2 py-0.5 rounded-md font-extrabold uppercase transition-all tracking-wider border cursor-pointer active:scale-95 ${
                                    prop.operation === 'venta' 
                                      ? 'bg-amber-100/80 text-amber-800 border-amber-200 hover:bg-amber-100' 
                                      : 'bg-emerald-100/80 text-emerald-800 border-emerald-250 hover:bg-emerald-105'
                                  }`}
                                  title="Clic para cambiar tipo de operación (Venta <-> Arriendo)"
                                >
                                  {prop.operation === 'venta' ? 'En Venta' : 'En Renta'}
                                </button>
                                <button 
                                  onClick={() => startEditingPrice(prop)}
                                  className="p-1 text-zinc-400 hover:text-amber-600 opacity-0 group-hover:opacity-100 transition-all rounded hover:bg-zinc-100"
                                  title="Editar Precio Rápido"
                                >
                                  <Edit3 className="h-3 w-3" />
                                </button>
                              </div>
                            )}
                          </td>

                          {/* Featured toggle */}
                          <td className="py-4 px-6 text-center">
                            <button
                              onClick={() => toggleFeatured(prop.id)}
                              className={`p-2 rounded-xl border transition-colors inline-flex justify-center items-center ${
                                prop.featured 
                                  ? 'bg-amber-500/10 border-amber-200 text-amber-700 hover:bg-amber-500/20' 
                                  : 'bg-white border-zinc-150 text-stone-400 hover:bg-stone-50 hover:text-stone-600'
                              }`}
                              title={prop.featured ? "Quitar de destacados" : "Destacar en portada"}
                            >
                              <Star className={`h-4 w-4 ${prop.featured ? 'fill-amber-600' : ''}`} />
                            </button>
                          </td>

                          {/* Actions view / delete */}
                          <td className="py-4 px-6 text-right space-x-1.5">
                            <button
                              onClick={() => onViewPropertyDetail(prop.id)}
                              className="p-2 rounded-xl bg-stone-50 border border-zinc-150 text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                              title="Ver Ficha Completa"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => deleteProperty(prop.id)}
                              className="p-2 rounded-xl bg-red-50 border border-red-100 text-red-600 hover:bg-red-100 hover:border-red-200 transition-colors cursor-pointer"
                              title="Eliminar Propiedad"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>

                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile list view layout of properties */}
                <div className="block md:hidden divide-y divide-zinc-100 text-left">
                  {filteredProperties.map((prop) => (
                    <div key={prop.id} className="p-4 space-y-3">
                      <div className="flex gap-3">
                        <img 
                          src={prop.images[0]} 
                          alt={prop.title} 
                          referrerPolicy="no-referrer"
                          className="h-14 w-14 object-cover rounded-xl border border-zinc-150"
                        />
                        <div className="min-w-0 flex-grow">
                          <p className="font-bold text-stone-900 text-sm truncate">{prop.title}</p>
                          <p className="text-zinc-400 text-[10px] truncate">{prop.location.neighborhood}, {prop.location.city}</p>
                          <p className="text-[10px] text-zinc-500 mt-0.5">REF: {prop.id} · {prop.area} m² · {prop.bedrooms} hab</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center bg-stone-50 p-2.5 rounded-xl border border-zinc-100">
                        <div>
                          <p className="text-[9px] uppercase font-mono tracking-wider font-semibold text-zinc-400">Precio</p>
                          <p className="text-xs font-bold text-stone-900 mt-0.5">
                            ${prop.price.toLocaleString('es-MX')} <span className="text-[10px] font-medium capitalize">({prop.operation})</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleFeatured(prop.id)}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[10px] font-semibold transition-colors ${
                              prop.featured 
                                ? 'bg-amber-500/15 border-amber-200 text-amber-800' 
                                : 'bg-white border-zinc-150 text-stone-500'
                            }`}
                          >
                            <Star className={`h-3 w-3 ${prop.featured ? 'fill-amber-600 text-amber-700' : ''}`} />
                            <span>{prop.featured ? 'Destacado' : 'Destacar'}</span>
                          </button>

                          <button
                            onClick={() => onViewPropertyDetail(prop.id)}
                            className="p-1.5 rounded-lg bg-white border border-zinc-150 text-stone-700"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>

                          <button
                            onClick={() => deleteProperty(prop.id)}
                            className="p-1.5 rounded-lg bg-red-50 border border-red-100 text-red-650"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ) : (
              <div className="py-12 bg-white rounded-2xl border border-zinc-150 text-center">
                <AlertCircle className="h-10 w-10 text-zinc-300 mx-auto" />
                <p className="text-sm font-bold text-stone-800 mt-2">No se encontraron propiedades</p>
                <p className="text-xs text-zinc-500 mt-1 max-w-xs mx-auto">Pruebe modificando los términos de búsqueda en el panel.</p>
              </div>
            )}
          </div>
        )}

        {/* SUBTAB 3: CONTACT INBOX / LEADS CRM */}
        {activeSubTab === 'leads' && (
          <div className="space-y-4 animate-fade-in">
            {/* Filter buttons */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-3">
              <div className="flex items-center gap-1.5">
                <Filter className="h-4 w-4 text-zinc-400" />
                <span className="font-mono text-[10px] tracking-widest text-zinc-400 font-bold uppercase">Filtrar Estado:</span>
              </div>
              
              <div className="flex gap-2">
                {(['todos', 'nuevo', 'contactado', 'descartado'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setLeadStatusFilter(status)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize border transition-all cursor-pointer ${
                      leadStatusFilter === status
                        ? 'bg-stone-900 border-stone-900 text-white shadow-xs'
                        : 'bg-white border-zinc-150 text-stone-500 hover:text-stone-800 hover:bg-stone-50'
                    }`}
                  >
                    {status === 'todos' ? 'Todos los Mensajes' : status}
                    {status !== 'todos' && leads.filter(l => l.status === status).length > 0 && (
                      <span className={`ml-1.5 px-1 rounded-md text-[9px] font-bold font-mono ${
                        leadStatusFilter === status ? 'bg-white/20 text-white' : 'bg-zinc-100 text-stone-600'
                      }`}>
                        {leads.filter(l => l.status === status).length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* List of Leads */}
            {filteredLeads.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredLeads.map((lead) => (
                  <div 
                    key={lead.id} 
                    className={`bg-white rounded-2xl border p-5 shadow-xs flex flex-col justify-between space-y-4 text-left transition-all ${
                      lead.status === 'nuevo' 
                        ? 'border-amber-500/30 bg-gradient-to-br from-white to-amber-500/[0.015]' 
                        : 'border-zinc-150'
                    }`}
                  >
                    {/* Header: Name and Label status */}
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-sm text-stone-910">{lead.name}</p>
                          {lead.status === 'nuevo' && (
                            <span className="inline-block bg-amber-500 text-stone-950 text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded-md">
                              Pendiente
                            </span>
                          )}
                          {lead.status === 'contactado' && (
                            <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-100 text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded-md">
                              Contactado
                            </span>
                          )}
                          {lead.status === 'descartado' && (
                            <span className="inline-block bg-zinc-100 text-zinc-500 text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded-md">
                              Archivado
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-zinc-400 mt-1 font-mono">
                          Recibido el {new Date(lead.dateCreated).toLocaleDateString('es-MX', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>

                      {/* Delete Lead */}
                      <button 
                        onClick={() => deleteLead(lead.id)}
                        className="text-zinc-400 hover:text-red-650 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                        title="Eliminar Mensaje"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Metadata: Contact, phone, email & property requested */}
                    <div className="space-y-2 text-xs bg-stone-50 p-3 rounded-xl border border-stone-100/50">
                      
                      {/* Property request ref */}
                      <div className="flex items-start gap-2">
                        <Building className="h-3.5 w-3.5 text-zinc-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-zinc-450 font-medium">Inmueble de Interés:</span>{' '}
                          <button 
                            onClick={() => onViewPropertyDetail(lead.propertyId)}
                            className="font-bold text-stone-900 hover:text-amber-700 hover:underline inline text-left text-xs bg-transparent border-0 p-0"
                          >
                            {lead.propertyTitle} (Ref: {lead.propertyId})
                          </button>
                        </div>
                      </div>

                      {/* Email info */}
                      <div className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-zinc-400 flex-shrink-0" />
                        <a href={`mailto:${lead.email}`} className="text-stone-700 hover:text-amber-800 hover:underline truncate">
                          {lead.email}
                        </a>
                      </div>

                      {/* Phone info */}
                      <div className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-zinc-400 flex-shrink-0" />
                        <a href={`tel:${lead.phone}`} className="text-stone-700 hover:text-amber-800 hover:underline">
                          {lead.phone || 'Teléfono no facilitado'}
                        </a>
                      </div>

                      {/* Date preferred info */}
                      {lead.preferredDate && (
                        <div className="flex items-center gap-2 text-indigo-800 bg-indigo-50/40 border border-indigo-100/30 px-2 py-1 rounded-lg mt-0.5">
                          <Calendar className="h-3 w-3 text-indigo-500" />
                          <span className="font-semibold text-[10px]">Cita Propuesta: {new Date(lead.preferredDate).toLocaleDateString('es-MX', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}</span>
                        </div>
                      )}

                    </div>

                    {/* Customer Message Body */}
                    <div className="text-xs text-stone-800 leading-relaxed border-l-2 border-stone-200 pl-3 italic">
                      "{lead.message}"
                    </div>

                    {/* Footer Actions: Change Statuses */}
                    <div className="border-t border-zinc-100 pt-3.5 flex justify-end gap-2">
                      {lead.status !== 'nuevo' && (
                        <button
                          onClick={() => updateLeadStatus(lead.id, 'nuevo')}
                          className="px-3 py-1.5 rounded-lg border border-zinc-150 text-[11px] font-semibold text-stone-600 bg-white hover:bg-stone-50 active:scale-95 transition-all text-stone-700 cursor-pointer"
                        >
                          Marcar como Pendiente
                        </button>
                      )}

                      {lead.status !== 'contactado' && (
                        <button
                          onClick={() => updateLeadStatus(lead.id, 'contactado')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-[11px] font-semibold flex items-center gap-1 active:scale-95 transition-all cursor-pointer shadow-xs"
                        >
                          <Check className="h-3 w-3" />
                          <span>Marcar Contactado</span>
                        </button>
                      )}

                      {lead.status !== 'descartado' && (
                        <button
                          onClick={() => updateLeadStatus(lead.id, 'descartado')}
                          className="px-3 py-1.5 rounded-lg bg-zinc-100 text-stone-600 hover:bg-zinc-200 hover:text-stone-900 border border-zinc-150/40 text-[11px] font-semibold active:scale-95 transition-all cursor-pointer"
                        >
                          Archivar
                        </button>
                      )}
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 bg-white rounded-2xl border border-zinc-150 text-center">
                <Inbox className="h-10 w-10 text-zinc-300 mx-auto" />
                <p className="text-sm font-bold text-stone-850 mt-2">No se encontraron prospectos</p>
                <p className="text-xs text-zinc-500 mt-1 max-w-xs mx-auto">No hay mensajes de clientes con el filtro de estado actual.</p>
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
};
