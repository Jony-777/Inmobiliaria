import { Property } from './types';

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'Villa Minimalista de Lujo con Vistas al Mar',
    description: 'Espectacular villa contemporánea situada en la exclusiva zona de S\'Estanyol en Ibiza. Diseñada por un renombrado arquitecto, la propiedad destaca por sus líneas limpias, ventanales de suelo a techo y una distribución abierta que maximiza la luz natural y el disfrute de los amaneceres del Mediterráneo. Cuenta con piscina infinita de cloración salina, domótica integral de última generación y acabados de mármol travertino.',
    price: 3650000,
    location: {
      city: 'Ibiza',
      neighborhood: 'S\'Estanyol',
      address: 'Camí de S\'Estanyol, 42'
    },
    type: 'villa',
    operation: 'venta',
    bedrooms: 5,
    bathrooms: 6,
    area: 480,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Piscina Infinita',
      'Vistas al Mar',
      'Domótica Smart Home',
      'Gimnasio Privado',
      'Seguridad 24/7',
      'Bodega de Vinos',
      'Calefacción por Suelo Radiante'
    ],
    agent: {
      name: 'Elena Rostova',
      phone: '+34 612 345 678',
      email: 'elena.r@luxurydomus.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      rating: 4.9
    },
    yearBuilt: 2022,
    featured: true
  },
  {
    id: 'prop-2',
    title: 'Penthouse de Ensueño con Terraza Privada',
    description: 'Ático dúplex de diseño en pleno Barrio de Salamanca. Disfruta de una de las terrazas más exclusivas de Madrid, con zona lounge, cocina exterior y solárium. Al interior encontrarás techos altos, chimenea de diseño en el salón, cocina de chef equipada con electrodomésticos Miele y una suite principal con vestidor de ensueño e iluminación ambiental cálida.',
    price: 1890000,
    location: {
      city: 'Madrid',
      neighborhood: 'Salamanca',
      address: 'Calle Serrano, 84'
    },
    type: 'penthouse',
    operation: 'venta',
    bedrooms: 3,
    bathrooms: 3,
    area: 240,
    images: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Terraza Rooftop',
      'Jacuzzi Privado',
      'Cocina Gourmet',
      'Conserjería 24h',
      '2 Plazas de Garaje',
      'Trastero',
      'Armarios Empotrados'
    ],
    agent: {
      name: 'Carlos Mendoza',
      phone: '+34 688 231 990',
      email: 'carlos.m@luxurydomus.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 4.8
    },
    yearBuilt: 2020,
    featured: true
  },
  {
    id: 'prop-3',
    title: 'Casa Señorial Reformada con Jardín Histórico',
    description: 'Impresionante residencia unifamiliar en el barrio alto de Pedralbes, Barcelona. Esta propiedad combina la grandeza arquitectónica del siglo pasado con todas las comodidades modernas fruto de una reforma integral culminada en 2023. Ofrece un espectacular jardín maduro con alberca de diseño italiano, árboles frutales centenarios, un cenador exterior cubierto y un apartamento independiente para invitados.',
    price: 4200000,
    location: {
      city: 'Barcelona',
      neighborhood: 'Pedralbes',
      address: 'Avinguda de Pedralbes, 115'
    },
    type: 'casa',
    operation: 'venta',
    bedrooms: 6,
    bathrooms: 5,
    area: 550,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502005229762-fc1b2381f083?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Jardín de 1000m²',
      'Piscina Climatizada',
      'Casa de Invitados',
      'Cava de Vinos Subterránea',
      'Biblioteca',
      'Sistemas Eco-eficientes',
      'Paneles Solares'
    ],
    agent: {
      name: 'Elena Rostova',
      phone: '+34 612 345 678',
      email: 'elena.r@luxurydomus.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      rating: 4.9
    },
    yearBuilt: 1955,
    featured: true
  },
  {
    id: 'prop-4',
    title: 'Exclusivo Loft Industrial con Vistas Panorámicas',
    description: 'Situado en una antigua fábrica textil totalmente reformada en Poblenou, este magnífico loft representa la cima del diseño urbano. Enorme espacio diáfano de triple altura con vigas de hierro originales vistas, grandes claraboyas cenitales, cocina integrada con isla de mármol negro y una pasarela de cristal suspendida que conecta las habitaciones superiores. Vistas espectaculares a la ciudad.',
    price: 3400,
    location: {
      city: 'Barcelona',
      neighborhood: 'Poblenou',
      address: 'Carrer de Pujades, 212'
    },
    type: 'loft',
    operation: 'renta',
    bedrooms: 2,
    bathrooms: 2,
    area: 175,
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Concepto Abierto Loft',
      'Techos de Triple Altura',
      'Edificio Histórico',
      'Estudio/Oficina',
      'Balcón Privado',
      'Aparcamiento Bicicletas',
      'Climatización Central'
    ],
    agent: {
      name: 'Sofía Ortiz',
      phone: '+34 675 901 223',
      email: 'sofia.o@luxurydomus.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 4.7
    },
    yearBuilt: 2018,
    featured: false
  },
  {
    id: 'prop-5',
    title: 'Chalet Moderno de Estilo Ibicenco',
    description: 'Preciosa casa recién construida que adopta el icónico estilo ibicenco tradicional con un toque contemporáneo sutil. Situada en una de las lomas de Marbella, ofrece vistas infinitas a los campos de golf y la montaña de La Concha. Sus exteriores con paredes blancas encaladas y esquinas redondeadas crean un ambiente de paz zen inolvidable.',
    price: 1650000,
    location: {
      city: 'Marbella',
      neighborhood: 'Golden Mile',
      address: 'Urbanización Marbesa, Calle 4'
    },
    type: 'casa',
    operation: 'venta',
    bedrooms: 4,
    bathrooms: 4,
    area: 310,
    images: [
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Piscina infinity',
      'Estilo Mediterráneo',
      'Vistas a la Montaña',
      'Cerca de Campos de Golf',
      'Terrazas Solárium',
      'Garaje Doble',
      'Cocina Outdoor'
    ],
    agent: {
      name: 'Carlos Mendoza',
      phone: '+34 688 231 990',
      email: 'carlos.m@luxurydomus.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 4.8
    },
    yearBuilt: 2023,
    featured: false
  },
  {
    id: 'prop-6',
    title: 'Apartamento Altas Prestaciones con Vistas al Parque',
    description: 'Increíble piso de lujo en alquiler situado frente al idílico Parque del Retiro en Madrid. Un espacio con excelente luz, techos con molduras históricas restauradas meticulosamente y un proyecto de interiorismo de alto standing que incluye piezas de marcas renombradas italianas. Dispone de tres espectaculares suites completas.',
    price: 4900,
    location: {
      city: 'Madrid',
      neighborhood: 'Chamberí',
      address: 'Paseo de la Castellana, 142'
    },
    type: 'departamento',
    operation: 'renta',
    bedrooms: 3,
    bathrooms: 3.5,
    area: 190,
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Vistas al Parque',
      'Seguridad y Portería',
      'Cocina Amueblada de Lujo',
      'Aire Acondicionado Multi-zona',
      'Gimnasio Comunitario',
      'Trastero',
      'Suelo de Parquet Francés'
    ],
    agent: {
      name: 'Sofía Ortiz',
      phone: '+34 675 901 223',
      email: 'sofia.o@luxurydomus.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 4.7
    },
    yearBuilt: 2015,
    featured: true
  },
  {
    id: 'prop-7',
    title: 'Exclusiva Mansión de Diseño en La Zagaleta',
    description: 'La Zagaleta es conocida como la urbanización cerrada más segura y opulenta de Europa. Esta deslumbrante mansión ofrece la máxima privacidad posible, enmarcada por dehesas verdes y con impresionantes vistas al Estrecho de Gibraltar y el norte de África. Gran helipuerto privado, spa wellness con crioterapia, piscina cubierta termalizada y sala de cine integrada Dolby Atmos.',
    price: 8900000,
    location: {
      city: 'Marbella',
      neighborhood: 'La Zagaleta',
      address: 'Sector C, Parcela 12'
    },
    type: 'villa',
    operation: 'venta',
    bedrooms: 7,
    bathrooms: 9,
    area: 1250,
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'SPA y Sauna Wellness',
      'Helipuerto Comunitario',
      'Piscina Olímpica Cubierta',
      'Cine Dolby Atmos',
      'Apartamento de Servicio',
      'Garaje para 10 Autos',
      'Súper Privacidad'
    ],
    agent: {
      name: 'Elena Rostova',
      phone: '+34 612 345 678',
      email: 'elena.r@luxurydomus.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      rating: 4.9
    },
    yearBuilt: 2021,
    featured: true
  },
  {
    id: 'prop-8',
    title: 'Exclusivo Ático sobre el Puerto Náutico',
    description: 'Moderna propiedad en alquiler mensual con inmejorable orientación y acceso al puerto marítimo deportivo de Marina Botafoch, Ibiza. Totalmente amueblado de diseño contemporáneo, posee vistas magníficas a la antigua Dalt Vila y dispone de solárium privado de 80m² con jacuzzi calefaccionado de cristal acrílico.',
    price: 5200,
    location: {
      city: 'Ibiza',
      neighborhood: 'Talamanca',
      address: 'Paseo Juan Carlos I, Edificio Las Boas, 3B'
    },
    type: 'penthouse',
    operation: 'renta',
    bedrooms: 2,
    bathrooms: 2,
    area: 145,
    images: [
      'https://images.unsplash.com/photo-1545464693-f1798a373343?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Jacuzzi de Cristal',
      'Vistas a Dalt Vila',
      'Frente Marina Deportiva',
      'Gimnasio y SPA',
      'Seguridad Privada',
      'Tratamiento de Agua de Osmosis',
      'Concierge Service'
    ],
    agent: {
      name: 'Carlos Mendoza',
      phone: '+34 688 231 990',
      email: 'carlos.m@luxurydomus.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 4.8
    },
    yearBuilt: 2017,
    featured: false
  }
];

export const CITIES = ['Todas', 'Madrid', 'Barcelona', 'Ibiza', 'Marbella'];

export const FEATURES_LIST = [
  'Piscina Infinita',
  'Vistas al Mar',
  'Domótica Smart Home',
  'Gimnasio Privado',
  'Terraza Rooftop',
  'Jacuzzi Privado',
  'Jardín de 1000m²',
  'Cocina Gourmet',
  'Paneles Solares',
  'Cine Dolby Atmos'
];

export const INITIAL_LEADS = [
  {
    id: 'lead-1',
    propertyId: 'prop-1',
    propertyTitle: 'Villa Minimalista de Lujo con Vistas al Mar',
    name: 'Juan Carlos Torres',
    email: 'j.torres@corporativo.es',
    phone: '+34 600 111 222',
    message: 'Hola, me interesa agendar una visita privada para la villa en Ibiza la próxima semana. Contamos con financiación aprobada.',
    preferredDate: '2026-06-04',
    dateCreated: '2026-05-26T14:30:00.000Z',
    status: 'nuevo' as const
  },
  {
    id: 'lead-2',
    propertyId: 'prop-2',
    propertyTitle: 'Penthouse de Ensueño con Terraza Privada',
    name: 'Isabel Garmendia',
    email: 'isabel.garmendia@outlook.com',
    phone: '+34 655 443 322',
    message: 'Me gustaría recibir la ficha catastral detallada y los gastos de comunidad del ático en el Barrio de Salamanca.',
    preferredDate: '',
    dateCreated: '2026-05-27T09:15:00.000Z',
    status: 'contactado' as const
  },
  {
    id: 'lead-3',
    propertyId: 'prop-4',
    propertyTitle: 'Exclusivo Loft Industrial con Vistas Panorámicas',
    name: 'Marco Rossi',
    email: 'rossi.loft@creative.it',
    phone: '+39 333 445566',
    message: '¿El loft está disponible para arrendamiento de larga temporada (más de un año) y admite mascotas pequeñas?',
    preferredDate: '2026-06-01',
    dateCreated: '2026-05-28T04:20:00.000Z',
    status: 'nuevo' as const
  }
];

