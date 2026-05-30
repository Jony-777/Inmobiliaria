export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: {
    city: string;
    neighborhood: string;
    address: string;
  };
  type: 'casa' | 'departamento' | 'villa' | 'penthouse' | 'loft';
  operation: 'venta' | 'renta';
  bedrooms: number;
  bathrooms: number;
  area: number; // en m²
  images: string[];
  features: string[];
  agent: {
    name: string;
    phone: string;
    email: string;
    avatar: string;
    rating: number;
  };
  yearBuilt: number;
  featured: boolean;
}

export type PropertyFilter = {
  searchQuery: string;
  city: string;
  maxPrice: number;
  minPrice: number;
  bedrooms: string;
  type: string;
  operation: 'venta' | 'renta' | 'todos';
  sortBy: 'price-asc' | 'price-desc' | 'area-desc' | 'recent';
};

export interface Lead {
  id: string;
  propertyId: string;
  propertyTitle: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  preferredDate?: string;
  dateCreated: string;
  status: 'nuevo' | 'contactado' | 'descartado';
}

