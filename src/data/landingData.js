import { assetUrl } from '../utils/assetUrl';

export const NAV_LINKS = [
  { href: '#proyecto', label: 'Proyecto' },
  { href: '#areas', label: 'Áreas comunes' },
  { href: '#interiores', label: 'Interiores' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Contáctanos', isButton: true },
];

export const PROJECT_FACTS = [
  { value: '12', label: 'PISOS' },
  { value: '48', label: 'DEPARTAMENTOS' },
  { value: '2–3', label: 'DORMITORIOS' },
];

export const COMMON_AREAS_GALLERY = [
  { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900', alt: 'Lobby', caption: 'Lobby' },
  { src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900', alt: 'Sala de estar', caption: 'Sala de estar' },
  { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900', alt: 'Terraza', caption: 'Terraza' },
  { src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900', alt: 'Zona social', caption: 'Zona social' },
  { src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900', alt: 'Área de descanso', caption: 'Área de descanso' },
  { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900', alt: 'Terraza exterior', caption: 'Terraza exterior' },
  { src: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=900', alt: 'Sala lounge', caption: 'Sala lounge' },
  { src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900', alt: 'Gimnasio', caption: 'Gimnasio' },
  { src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900', alt: 'Sala multiusos', caption: 'Sala multiusos' },
  { src: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=900', alt: 'Zona de lectura', caption: 'Zona de lectura' },
  { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900', alt: 'Recepción', caption: 'Recepción' },
  { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900', alt: 'Patio interior', caption: 'Patio interior' },
  { src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900', alt: 'Comedor común', caption: 'Comedor común' },
  { src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900', alt: 'Espacio de encuentro', caption: 'Espacio de encuentro' },
  { src: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=900', alt: 'Área de reuniones', caption: 'Área de reuniones' },
];

export const INTERIORS_GALLERY = [
  { src: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=900', alt: 'Sala', caption: 'Sala' },
  { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900', alt: 'Comedor', caption: 'Comedor' },
  { src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900', alt: 'Dormitorio principal', caption: 'Dormitorio principal' },
  { src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900', alt: 'Cocina', caption: 'Cocina' },
  { src: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=900', alt: 'Baño', caption: 'Baño' },
  { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900', alt: 'Sala de estar', caption: 'Sala de estar' },
  { src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900', alt: 'Dormitorio secundario', caption: 'Dormitorio secundario' },
  { src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900', alt: 'Terraza privada', caption: 'Terraza privada' },
  { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900', alt: 'Cocina integrada', caption: 'Cocina integrada' },
  { src: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=900', alt: 'Comedor diario', caption: 'Comedor diario' },
  { src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900', alt: 'Walk-in closet', caption: 'Walk-in closet' },
  { src: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=900', alt: 'Baño principal', caption: 'Baño principal' },
  { src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900', alt: 'Espacio de trabajo', caption: 'Espacio de trabajo' },
  { src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900', alt: 'Estar familiar', caption: 'Estar familiar' },
  { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900', alt: 'Detalle interior', caption: 'Detalle interior' },
];

export const TYPOLOGIES = [
  {
    id: '2d',
    label: '2 dormitorios',
    src: assetUrl('assets/2dorm.png'),
    alt: 'Plano de departamento de 2 dormitorios',
    brochureUrl: 'https://drive.google.com/',
  },
  {
    id: '3d',
    label: '3 dormitorios',
    src: assetUrl('assets/tipologia-3-dormitorios.png'),
    alt: 'Plano de departamento de 3 dormitorios',
    brochureUrl: 'https://drive.google.com/',
  },
  {
    id: 'duplex',
    label: 'Dúplex',
    src: assetUrl('assets/tipologia-duplex.png'),
    alt: 'Plano de departamento dúplex',
    brochureUrl: 'https://drive.google.com/',
  },
];

export const LOCATION_INFO = {
  mapsUrl:
    'https://www.google.com/maps/place/Jr.+Rep%C3%BAblica+del+L%C3%ADbano+161,+Lima+15023/@-12.0833132,-76.9790447,17z',
  mapImageSrc: assetUrl('assets/mapa-atenas.png'),
  mapImageAlt: 'Mapa de ubicación del proyecto Atenas en Jr. República del Líbano 161, Surco',
};

export const LOCATION_CATEGORIES = [
  {
    id: 'supermercados',
    label: 'Supermercados',
    places: [
      {
        id: 'plaza-vea-jockey',
        name: 'Plaza Vea Jockey',
        mapsQuery: 'Plaza Vea Jockey Plaza, Santiago de Surco, Lima',
        xPct: 73.07,
        yPct: 63.37,
      },
      {
        id: 'tottus-jockey',
        name: 'Tottus Jockey Plaza',
        mapsQuery: 'Tottus Jockey Plaza, Santiago de Surco, Lima',
        xPct: 52.02,
        yPct: 70.25,
      },
      {
        id: 'plaza-vea-salamanca',
        name: 'Plaza Vea Salamanca',
        mapsQuery: 'Plaza Vea Salamanca, Ate, Lima',
        xPct: 10.55,
        yPct: 20.17,
      },
      {
        id: 'tambo-paracas',
        name: 'Tambo+ Neptuno',
        mapsQuery: 'Tambo Av Los Paracas, Santiago de Surco, Lima',
        xPct: 48.91,
        yPct: 35.71,
      },
      {
        id: 'oxxo-palmeras',
        name: 'Oxxo Monterrico',
        mapsQuery: 'Oxxo Av Las Palmeras, Santiago de Surco, Lima',
        xPct: 89.04,
        yPct: 70.76,
      },
    ],
  },
  {
    id: 'centros-comerciales',
    label: 'Centros comerciales',
    places: [
      {
        id: 'jockey-plaza',
        name: 'C.C. Jockey Plaza',
        mapsQuery: 'Centro Comercial Jockey Plaza, Santiago de Surco, Lima',
        xPct: 67.47,
        yPct: 73.58,
      },
      {
        id: 'boulevard-jockey',
        name: 'Boulevard Jockey',
        mapsQuery: 'Boulevard Jockey Plaza, Santiago de Surco, Lima',
        xPct: 75.9,
        yPct: 66.04,
      },
      {
        id: 'sodimac-jockey',
        name: 'Sodimac',
        mapsQuery: 'Sodimac Jockey Plaza, Santiago de Surco, Lima',
        xPct: 53.04,
        yPct: 81.13,
      },
      {
        id: 'falabella-jockey',
        name: 'Falabella',
        mapsQuery: 'Saga Falabella Jockey Plaza, Santiago de Surco, Lima',
        xPct: 58.84,
        yPct: 79.23,
        labelPosition: 'bottom',
      },
      {
        id: 'ripley-jockey',
        name: 'Ripley',
        mapsQuery: 'Ripley Jockey Plaza, Santiago de Surco, Lima',
        xPct: 74.81,
        yPct: 75.51,
        labelPosition: 'bottom',
      },
    ],
  },
  {
    id: 'colegios',
    label: 'Colegios',
    places: [
      {
        id: 'pamer-paracas',
        name: 'Colegio Pamer',
        mapsQuery: 'Colegio Pamer Salamanca, Ate, Lima',
        xPct: 48.58,
        yPct: 20.01,
        labelPosition: 'bottom',
      },
      {
        id: 'saco-oliveros',
        name: 'Colegio Saco Oliveros',
        mapsQuery: 'Colegio Saco Oliveros Salamanca, Ate, Lima',
        xPct: 45.97,
        yPct: 17.32,
      },
      {
        id: 'jj-rousseau',
        name: 'I.E. Juan Jacobo Rousseau',
        mapsQuery: 'Colegio Juan Jacobo Rousseau, Santiago de Surco, Lima',
        xPct: 55.42,
        yPct: 53.77,
      },
      {
        id: 'carbajal-segura',
        name: 'I.E. Fernando Carbajal',
        mapsQuery: 'I.E. 6039 Fernando Carbajal Segura, Ate, Lima',
        xPct: 34.03,
        yPct: 50.72,
      },
      {
        id: 'trilce-salamanca',
        name: 'Colegio Trilce',
        mapsQuery: 'Colegio Trilce Salamanca, Ate, Lima',
        xPct: 16.87,
        yPct: 17.92,
      },
      {
        id: 'icpna-monterrico',
        name: 'ICPNA Monterrico',
        mapsQuery: 'ICPNA Monterrico, Santiago de Surco, Lima',
        xPct: 91.28,
        yPct: 46.66,
      },
    ],
  },
  {
    id: 'salud',
    label: 'Salud',
    places: [
      {
        id: 'jockey-salud',
        name: 'Jockey Salud',
        mapsQuery: 'Jockey Salud, Santiago de Surco, Lima',
        xPct: 63.77,
        yPct: 66.08,
      },
      {
        id: 'clinica-arroyo',
        name: 'Clínica Kalieska Arroyo',
        mapsQuery: 'Clinica Kalieska Arroyo, Santiago de Surco, Lima',
        xPct: 55.39,
        yPct: 57.33,
      },
      {
        id: 'policlinico-salamanca',
        name: 'Policlínico Salamanca',
        mapsQuery: 'Policlinico Salamanca, Ate, Lima',
        xPct: 12.04,
        yPct: 18.53,
      },
    ],
  },
  {
    id: 'entretenimiento',
    label: 'Entretenimiento',
    places: [
      {
        id: 'cinemark-jockey',
        name: 'Cinemark',
        mapsQuery: 'Cinemark Jockey Plaza, Santiago de Surco, Lima',
        xPct: 72.6,
        yPct: 63.3,
      },
      {
        id: 'happyland-jockey',
        name: 'Happyland',
        mapsQuery: 'Happyland Jockey Plaza, Santiago de Surco, Lima',
        xPct: 63.89,
        yPct: 80.74,
      },
      {
        id: 'parque-neptuno',
        name: 'Parque Neptuno',
        mapsQuery: 'Parque Neptuno, Santiago de Surco, Lima',
        xPct: 76.88,
        yPct: 34.21,
      },
      {
        id: 'parque-amistad',
        name: 'Parque Amistad',
        mapsQuery: 'Parque Amistad, Ate, Lima',
        xPct: 38.22,
        yPct: 40.77,
      },
      {
        id: 'fight-lab',
        name: 'Fight Lab',
        mapsQuery: 'Fight Lab Peru, Santiago de Surco, Lima',
        xPct: 90.86,
        yPct: 69.67,
      },
    ],
  },
];

export const CONTACT_FIELDS = [
  { name: 'firstName', type: 'text', label: 'Nombre', autoComplete: 'given-name', required: true },
  { name: 'lastName', type: 'text', label: 'Apellido', autoComplete: 'family-name', required: false },
  { name: 'email', type: 'email', label: 'Correo electrónico', autoComplete: 'email', required: true },
  { name: 'phone', type: 'tel', label: 'Teléfono', autoComplete: 'tel', required: true },
];

export const LEGAL_LINKS = [
  { href: 'URL-POLITICAS-DE-PRIVACIDAD', label: 'Políticas de privacidad' },
  { href: 'URL-TERMINOS-Y-CONDICIONES', label: 'Términos y condiciones' },
];

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'URL-INSTAGRAM',
    iconPath:
      'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6zM17.5 5.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z',
  },
  {
    name: 'Facebook',
    href: 'URL-FACEBOOK',
    iconPath:
      'M13.5 22v-8.8h3l.45-3.45H13.5V7.55c0-1 .28-1.68 1.72-1.68h1.84V2.78A24 24 0 0 0 14.38 2c-2.66 0-4.48 1.63-4.48 4.62v2.58H6.9v3.45h3V22h3.6z',
  },
  {
    name: 'LinkedIn',
    href: 'URL-LINKEDIN',
    iconPath:
      'M5.2 3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM3.3 9h3.8v12H3.3zM9.4 9H13v1.65h.05A3.95 3.95 0 0 1 16.6 8.7c3.85 0 4.55 2.53 4.55 5.82V21h-3.8v-5.75c0-1.37-.03-3.13-1.9-3.13-1.9 0-2.2 1.48-2.2 3.03V21H9.4z',
  },
];
