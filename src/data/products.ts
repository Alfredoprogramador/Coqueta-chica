import { Product } from '../types';
import heroBannerImg from '../assets/images/coqueta_hero_banner_1785093921543.jpg';
import collectionImg from '../assets/images/coqueta_collection_1785093934720.jpg';

export const HERO_BANNER_IMAGE = heroBannerImg;
export const COLLECTION_IMAGE = collectionImg;

export const PRODUCTS: Product[] = [
  // --- ROPA DEPORTIVA (Estilo ALO) ---
  {
    id: 'dep-01',
    name: 'Conjunto Deportivo "Aura Sculpt" Pink Rose',
    description: '',
    priceBRL: 185,
    category: 'deportiva',
    stockType: 'inmediato',
    image: '',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Rosa Pastel', hex: '#F4C2C2' },
      { name: 'Negro Chic', hex: '#1A1A1A' },
      { name: 'Verde Oliva', hex: '#556B2F' }
    ],
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 38,
    tags: ['Estilo ALO', 'Autoestima', 'Fitness Chic']
  },
  {
    id: 'dep-02',
    name: 'Chaqueta "Aesthetic Flow" Windbreaker',
    description: '',
    priceBRL: 210,
    category: 'deportiva',
    stockType: 'por_pedido',
    image: '',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blanco Perla', hex: '#F9F6F0' },
      { name: 'Nude Soft', hex: '#E0C9B6' }
    ],
    isFeatured: false,
    rating: 4.8,
    reviewsCount: 19,
    tags: ['Deportivo', 'Streetwear']
  },
  {
    id: 'dep-03',
    name: 'Top Deportivo "Glow Seamless"',
    description: '',
    priceBRL: 85,
    category: 'deportiva',
    stockType: 'inmediato',
    image: '',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Malva Romántico', hex: '#CDA4DE' },
      { name: 'Blanco', hex: '#FFFFFF' }
    ],
    rating: 4.7,
    reviewsCount: 24
  },

  // --- VESTIDOS Y TOPS ---
  {
    id: 'ves-01',
    name: 'Vestido "Romance Chic" Midi Satinado',
    description: '',
    priceBRL: 260,
    category: 'vestidos_tops',
    stockType: 'inmediato',
    image: '',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Rosa Champagne', hex: '#E8C3B9' },
      { name: 'Negro Azabache', hex: '#0D0D0D' },
      { name: 'Rojo Pasión', hex: '#8B0000' }
    ],
    isFeatured: true,
    isBestSeller: true,
    rating: 5.0,
    reviewsCount: 42,
    tags: ['Elegante', 'Noche', 'Amor Propio']
  },
  {
    id: 'ves-02',
    name: 'Blusa "Seda Glam" Manga Abullonada',
    description: '',
    priceBRL: 140,
    category: 'vestidos_tops',
    stockType: 'por_pedido',
    image: '',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Marfil', hex: '#FFFFF0' },
      { name: 'Rosa Viejita', hex: '#D8A7B1' }
    ],
    rating: 4.8,
    reviewsCount: 15
  },
  {
    id: 'ves-03',
    name: 'Franela Oversized "Self-Love Club"',
    description: '',
    priceBRL: 95,
    category: 'vestidos_tops',
    stockType: 'inmediato',
    image: '',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blanco Algodón', hex: '#FDFDFD' },
      { name: 'Gris Melange', hex: '#BEBEBE' }
    ],
    rating: 4.9,
    reviewsCount: 29
  },
  // --- PANTALONES Y JEANS ---
  {
    id: 'hom-02',
    name: 'Shorts de tela de peluche',
    description: 'Los shorts de tela de peluche son prendas cómodas, suaves y abrigadas, ideales para estar en casa, dormir o armar conjuntos de pijama.',
    priceBRL: 20,
    category: 'pantalones_jeans',
    stockType: 'inmediato',
    stockCount: 3,
    image: 'https://fotos.coqueta-chic.bid/produtos%20coqueta-chic/WhatsApp%20Image%202026-11-08%20at%2009.47.52.jpeg',
    rating: 0,
    reviewsCount: 0
  },
  {
    id: 'pan-01',
    name: 'Mono de tela de peluche',
    description: 'Talla única, textura externa aterciopelada, mullida y muy suave, con opciones en colores unicolores o estampados variados.',
    priceBRL: 40,
    category: 'pantalones_jeans',
    stockType: 'inmediato',
    stockCount: 3,
    image: 'https://fotos.coqueta-chic.bid/produtos%20coqueta-chic/WhatsApp%20Image%202026-11-08%20at%2009.51.53.jpeg',
    sizes: ['Talla única'],
    rating: 0,
    reviewsCount: 0
  },
  {
    id: 'pan-02',
    name: 'Jeans "Coqueta Curve" Mom Fit',
    description: '',
    priceBRL: 195,
    category: 'pantalones_jeans',
    stockType: 'inmediato',
    image: '',
    sizes: ['36', '38', '40', '42'],
    colors: [
      { name: 'Azul Medio', hex: '#4682B4' },
      { name: 'Azul Claro', hex: '#87CEEB' }
    ],
    rating: 4.8,
    reviewsCount: 27
  },

  // --- ACCESORIOS Y BOLSOS ---
  {
    id: 'acc-03',
    name: 'Set de Anillos "Minimal Glam" (5 piezas)',
    description: '',
    priceBRL: 75,
    category: 'accesorios_bolsos',
    stockType: 'inmediato',
    image: '',
    rating: 4.7,
    reviewsCount: 18
  },

  // --- MAQUILLAJE Y CUIDADO FACIAL ---
  {
    id: 'hog-01',
    name: 'Protector solar con base Disaar',
    description: 'Protector solar SPF 50, protección instantánea, base, sin aceite, ¡Protección solar, protección perfecta, cobertura hidratante! Producto orgánico.',
    priceBRL: 36,
    category: 'maquillaje_facial',
    stockType: 'inmediato',
    stockCount: 1,
    image: 'https://fotos.coqueta-chic.bid/produtos%20coqueta-chic/WhatsApp%20Image%202026-11-08%20at%2010.06.20.jpeg',
    rating: 0,
    reviewsCount: 0
  },
  {
    id: 'acc-02',
    name: 'Protector solar (LA ROCHE-POSAY)',
    description: 'Protege la piel del rostro de los rayos solares UVA y UVB previniendo manchas y arrugas prematuras. Para piel mixta a grasa.',
    priceBRL: 36,
    category: 'maquillaje_facial',
    stockType: 'inmediato',
    stockCount: 3,
    image: 'https://fotos.coqueta-chic.bid/produtos%20coqueta-chic/WhatsApp%20Image%202026-11-08%20at%2010.03.47.jpeg',
    rating: 0,
    reviewsCount: 0
  },
  {
    id: 'acc-01',
    name: 'Lip Gloss marca Dolce bella',
    description: 'Hidrata los labios y le da un brillo hermoso. Ideal para las chicas que les encanta un look natural. Disponibles en colores suaves.',
    priceBRL: 40,
    category: 'maquillaje_facial',
    stockType: 'inmediato',
    stockCount: 5,
    image: 'https://fotos.coqueta-chic.bid/produtos%20coqueta-chic/WhatsApp%20Image%202026-11-08%20at%2010.01.11.jpeg',
    rating: 0,
    reviewsCount: 0
  },
  {
    id: 'maq-01',
    name: 'Rimel Salomé (a prueba de agua)',
    description: 'Una máscara con cepillo de cerdas sintéticas que te aportará pestañas más largas y mayor volumen; de color negro y a prueba de agua con una formulación que hidrata y cuida tus pestañas',
    priceBRL: 75,
    category: 'maquillaje_facial',
    stockType: 'inmediato',
    stockCount: 3,
    image: 'https://fotos.coqueta-chic.bid/produtos%20coqueta-chic/WhatsApp%20Image%202026-11-08%20at%2009.42.35.jpeg',
    colors: [
      { name: 'Pink Love', hex: '#FFB6C1' },
      { name: 'Nude Shimmer', hex: '#D2B48C' }
    ],
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 61
  },
  {
    id: 'maq-02',
    name: 'Tinta para labios USHAS',
    description: 'Tinta para labios y mejillas, ideales para mantener un color natural durante horas sin que se retire fácilmente. Vienen en 3 tonos rojizos con excelente pigmentación.',
    priceBRL: 16,
    category: 'maquillaje_facial',
    stockType: 'inmediato',
    stockCount: 3,
    image: 'https://fotos.coqueta-chic.bid/produtos%20coqueta-chic/WhatsApp%20Image%202026-11-08%20at%2009.54.53.jpeg',
    rating: 0,
    reviewsCount: 0
  },

  // --- ROPA HOMBRES (Hombre Chic) ---
  {
    id: 'hom-01',
    name: 'Camisa oversize de caballero',
    description: 'Material 100% algodón. Talla M.',
    priceBRL: 50,
    category: 'hombres',
    stockType: 'inmediato',
    stockCount: 1,
    image: 'https://fotos.coqueta-chic.bid/produtos%20coqueta-chic/WhatsApp%20Image%202026-11-08%20at%2009.45.17.jpeg',
    sizes: ['M'],
    rating: 0,
    reviewsCount: 0
  },
  // --- HOGAR / HOME CHIC ---
  {
    id: 'hog-02',
    name: 'Manta / Cobija Fluffy "Luxe Hug"',
    description: '',
    priceBRL: 165,
    category: 'hogar',
    stockType: 'inmediato',
    image: '',
    rating: 4.9,
    reviewsCount: 35
  },
  {
    id: 'hog-03',
    name: 'Set de Toallas de Baño "Spa Soft" (3 Piezas)',
    description: '',
    priceBRL: 180,
    category: 'hogar',
    stockType: 'inmediato',
    image: '',
    rating: 4.8,
    reviewsCount: 16
  }
];

export const CATEGORY_LABELS: Record<string, { title: string; iconName: string }> = {
  todos: { title: 'Ver Todo', iconName: 'Sparkles' },
  deportiva: { title: 'Ropa Deportiva (ALO Vibe)', iconName: 'Dumbbell' },
  vestidos_tops: { title: 'Vestidos & Blusas', iconName: 'Shirt' },
  pantalones_jeans: { title: 'Jeans & Pantalones', iconName: 'Scissors' },
  accesorios_bolsos: { title: 'Accesorios & Bolsos', iconName: 'ShoppingBag' },
  maquillaje_facial: { title: 'Maquillaje & Cuidado Facial', iconName: 'Smile' },
  hombres: { title: 'Sección Hombre', iconName: 'User' },
  hogar: { title: 'Hogar & Confort', iconName: 'Home' }
};

export const REVIEWS: Record<string, any>[] = [
  {
    id: 'rev-1',
    userName: 'Valeria M.',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
    comment: '¡El conjunto deportivo Pink Rose me hizo sentir tan segura! La calidad es igual o mejor que ALO Yoga. Llegó súper rápido a Caracas vía MRW.',
    rating: 5,
    date: 'Hace 3 días',
    productName: 'Conjunto Deportivo "Aura Sculpt"'
  },
  {
    id: 'rev-2',
    userName: 'Camila R.',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop',
    comment: 'Coqueta Chic es mi tienda favorita. El empaque huele delicioso y las telas son de ensueño. Invertir en mí valió cada centavo.',
    rating: 5,
    date: 'Hace 1 semana',
    productName: 'Vestido "Romance Chic"'
  },
  {
    id: 'rev-3',
    userName: 'Sofia B.',
    userAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=150&auto=format&fit=crop',
    comment: 'Compré las sábanas satinadas y el lip gloss glow. ¡Pagué por Binance en 2 minutos y la atención por WhatsApp fue súper atenta!',
    rating: 5,
    date: 'Hace 2 semanas',
    productName: 'Juego de Sábanas Satinadas'
  }
];
