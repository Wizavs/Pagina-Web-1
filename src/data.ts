import { Product, Category, Review } from './types';

export const CATEGORIES: Category[] = [
  {
    id: "gafas",
    name: "Gafas de AR",
    icon: "GlassWater", // We map these to Lucide icons dynamically
    description: "Sistemas holográficos para proyección retiniana directa."
  },
  {
    id: "casco",
    name: "Cascos VR",
    icon: "Tv",
    description: "Inmersión total de 360 grados asistido por biofc."
  },
  {
    id: "auriculares",
    name: "Audífonos Gamer",
    icon: "Headphones",
    description: "Sistemas de audio feedback cerebral de alta gama."
  },
  {
    id: "guante",
    name: "Guantes Hápticos",
    icon: "Hand",
    description: "Bio-actuadores para sentir texturas y pesos digitales."
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "neural-vision",
    name: "Neural Vision X",
    description: "Gafas de Realidad Aumentada ultra-delgadas con emisor de micro-proyección láser directa a la pupila. Sincronización inmediata con el nervio óptico.",
    price: 289900,
    originalPrice: 499900,
    badge: "Top Ventas",
    category: "gafas",
    specs: ["Retina Projection LED", "Latencia 0.05ms", "64 horas autonomía", "Overclocking HUD"],
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    stock: 12
  },
  {
    id: "titan-audio",
    name: "Titan Audio X",
    description: "Audífonos neuro-receptores de frecuencia inmersiva. Equipado con transductores de conducción ósea y 72 canales de posicionamiento de sonido dinámico.",
    price: 169900,
    originalPrice: 289900,
    badge: "Innovación",
    category: "auriculares",
    specs: ["Conducción ósea cerebral", "Aislamiento activo del 100%", "Carga inalámbrica ultra", "Cojinetes refrigerados por gel"],
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    stock: 24
  },
  {
    id: "aegis-vr",
    name: "Aegis Neuromorphic VR",
    description: "Casco de Realidad Virtual definitiva de matriz biológica. Resolución de 16K por ojo con seguimiento láser activo y estimulación sensorial de baja intensidad.",
    price: 349900,
    originalPrice: 599900,
    badge: "Premium",
    category: "casco",
    specs: ["Pantallas MicroOLED 16K", "Frecuencia de refresco 240Hz", "Escáner facial dinámico", "Acondicionamiento neural integrado"],
    image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    stock: 8
  },
  {
    id: "synapse-gloves",
    name: "Synapse Haptic Gloves",
    description: "Guantes robóticos ultralivianos de nanofibra con 120 micromotores piezoeléctricos independientes. Siente la resistencia de vientos, agua y pesos virtuales.",
    price: 149900,
    originalPrice: 249900,
    badge: "Novedad",
    category: "guante",
    specs: ["Nanofibras de carbono", "Feedback háptico térmico integrado", "Control mediante gestos cuánticos", "Duración batería 48h"],
    image: "/src/assets/images/nanotech_glove_1782430883279.jpg",
    rating: 4.7,
    stock: 15
  },
  {
    id: "vortex-audio",
    name: "Vortex Spatial Audio Stream",
    description: "Banda de cuello con transductores acústicos magnéticos que crean una burbuja de sonido espacial de 360° exclusiva para tus oídos sin aislarte del entorno.",
    price: 119900,
    originalPrice: 199900,
    badge: "Más Vendido",
    category: "auriculares",
    specs: ["Burbuja acústica dirigida", "Cancelación de interferencias externa", "Diseño ergonómico ciberdérmico", "Micrófonos de haz inteligente"],
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    stock: 30
  },
  {
    id: "cyberdeck-core",
    name: "Cyberdeck Core V3",
    description: "Centro de cómputo vestible autónomo para simulación holográfica. Ofrece almacenamiento criogénico, chip de encriptación cuántica y emisor de proyecciones.",
    price: 399900,
    originalPrice: 689900,
    badge: "Edición Limitada",
    category: "gafas",
    specs: ["Procesador Cibertrónico de 12 núcleos", "1TB Almacenamiento criogénico", "Módulo de intrusión recreativa", "Carcasa de aleación biomórfica"],
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=600",
    rating: 5.0,
    stock: 5
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    user: "Carlos M.",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    comment: "La mejor experiencia de Realidad Virtual que he probado en toda mi vida. El Aegis VR se siente como estar conectado directamente a la matriz cibernética. El envío con drones tardó solo 2 horas en llegar a Bogotá.",
    date: "Ayer",
    verified: true
  },
  {
    id: "rev-2",
    user: "Andrea R.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    comment: "Diseño premium absoluto y excelente ergonomía. Las Gafas Neural Vision X son comodísimas, puedo trabajar todo el día viendo interfaces holográficas sin ningún cansancio visual. ¡Altamente recomendadas!",
    date: "Hace 3 días",
    verified: true
  },
  {
    id: "rev-3",
    user: "David P.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    rating: 4.9,
    comment: "Me impresionó la Titan Audio X, el sonido espacial es impecable. El soporte de NOVA me ayudó a sincronizar el firmware con mis parches cerebrales en segundos. Gran descuento y excelente atención.",
    date: "Hace 1 semana",
    verified: true
  },
  {
    id: "rev-4",
    user: "Julián S.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    comment: "El guante háptico Synapse superó todas mis expectativas. Sentir la textura y la temperatura de los objetos dentro del juego de simulación es de otro mundo. ¡La latencia cero es completamente real!",
    date: "Hace 1 semana",
    verified: true
  },
  {
    id: "rev-5",
    user: "Camila V.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    rating: 4.8,
    comment: "Llevo usando el Vortex Spatial Audio por 2 semanas y es increíble para streamear. Escucho los pasos de los rivales con precisión quirúrgica y mis oídos descansan por completo. Además el diseño ciberdérmico luce espectacular en cámara.",
    date: "Hace 2 semanas",
    verified: true
  },
  {
    id: "rev-6",
    user: "Esteban K.",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    comment: "El Cyberdeck Core V3 es una obra de arte. La aleación biomórfica de la carcasa, junto con el procesador cibertrónico de 12 núcleos, maneja cualquier carga holográfica sin pestañear. ¡Completamente fascinado!",
    date: "Hace 3 semanas",
    verified: true
  },
  {
    id: "rev-7",
    user: "Mateo R.",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150",
    rating: 4.9,
    comment: "Adquirí el combo completo de Titan Audio y las gafas neuronales. La sincronización binaural táctica con mi bio-receptor es instantánea. La atención al cliente fue sumamente veloz a través de WhatsApp.",
    date: "Hace 1 mes",
    verified: true
  },
  {
    id: "rev-8",
    user: "Valeria M.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    comment: "Espectacular experiencia de compra. El despacho por dron a Medellín tardó poquísimo tiempo. El empaque presurizado protege los microchips neuronales de forma impecable. Volveré a comprar sin dudar.",
    date: "Hace 1 mes",
    verified: true
  }
];

export const BRANDING = {
  title: "WIZAVS",
  slogan: "Artificial Intelligence • Cyber Security • Future Technology",
  version: "4.2"
};
