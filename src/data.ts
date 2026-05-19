import type { VendorProfile } from './context/AuthContext';

export interface Vendor extends VendorProfile {
  coverImage: string;
}

export interface Order {
  id: string;
  clientId: string;
  vendorId: string;
  clientName: string;
  vendorName: string;
  clothingType: string;
  fitType: string;
  fabricType?: string;
  deliveryDate?: string;
  measurementProfile?: MeasurementProfile;
  inspirationImages: string[];
  specialInstructions?: string;
  price?: number;
  status: 'pending' | 'accepted' | 'in_progress' | 'ready' | 'delivered' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface MeasurementProfile {
  id: string;
  name: string;
  height: number;
  chest: number;
  waist: number;
  hip: number;
  shoulder: number;
  sleeve: number;
  neck: number;
  thigh: number;
  inseam: number;
  isAI: boolean;
}

export interface ChatMessage {
  id: string;
  orderId: string;
  senderId: string;
  senderName: string;
  senderRole: 'client' | 'vendor';
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface Review {
  id: string;
  vendorId: string;
  clientName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export const CLOTHING_TYPES = [
  'Senator',
  'Agbada',
  'Wedding Gown',
  'Native Wear',
  'Suit',
  'Kaftan',
  'Corporate Wear',
  'Isiagu',
  'Aso Oke',
  'Casual Wear',
];

export const FIT_TYPES = ['Slim Fit', 'Fitted', 'Regular', 'Baggy'];

export const FABRIC_TYPES = [
  'Cotton',
  'Linen',
  'Silk',
  'Aso Oke',
  'Ankara',
  'Lace',
  'Cashmere',
  'Wool',
  'Chiffon',
  'Velvet',
];

export const VENDORS: Vendor[] = [
  {
    id: 'vendor-1',
    email: 'adebayo@fitnaija.com',
    fullName: 'Adebayo Johnson',
    phone: '+234 802 345 6789',
    role: 'vendor',
    avatar: '/vendor-1.jpg',
    location: 'Ikeja, Lagos',
    bio: 'Master tailor with over 15 years of experience in bespoke menswear. Specializing in traditional Nigerian attire and modern fusion wear. Every stitch tells a story of precision and cultural pride.',
    shopName: "Adebayo's Atelier",
    yearsOfExperience: 15,
    specialties: ['Agbada', 'Senator', 'Suit', 'Kaftan'],
    portfolioImages: ['/portfolio-1.jpg', '/portfolio-2.jpg', '/portfolio-4.jpg', '/portfolio-7.jpg'],
    pricing: {
      Senator: { min: 15000, max: 50000 },
      Agbada: { min: 25000, max: 80000 },
      Suit: { min: 30000, max: 100000 },
      Kaftan: { min: 12000, max: 40000 },
    },
    rating: 4.8,
    reviewCount: 124,
    isVerified: true,
    createdAt: '2020-03-15',
    coverImage: '/hero-agbada.jpg',
  },
  {
    id: 'vendor-2',
    email: 'amaka@fitnaija.com',
    fullName: 'Amaka Okonkwo',
    phone: '+234 803 456 7890',
    role: 'vendor',
    avatar: '/vendor-2.jpg',
    location: 'Lekki, Lagos',
    bio: 'Award-winning fashion designer specializing in bridal wear and luxury womenswear. Bringing dreams to life through fabric and thread. Featured in Vogue Africa.',
    shopName: 'Amaka Couture',
    yearsOfExperience: 12,
    specialties: ['Wedding Gown', 'Native Wear', 'Corporate Wear', 'Aso Oke'],
    portfolioImages: ['/portfolio-3.jpg', '/portfolio-5.jpg', '/portfolio-6.jpg'],
    pricing: {
      'Wedding Gown': { min: 80000, max: 300000 },
      'Native Wear': { min: 20000, max: 70000 },
      'Corporate Wear': { min: 25000, max: 60000 },
      'Aso Oke': { min: 35000, max: 100000 },
    },
    rating: 4.9,
    reviewCount: 89,
    isVerified: true,
    createdAt: '2018-01-20',
    coverImage: '/portfolio-3.jpg',
  },
  {
    id: 'vendor-3',
    email: 'deji@fitnaija.com',
    fullName: 'Deji Adeleke',
    phone: '+234 804 567 8901',
    role: 'vendor',
    avatar: '/vendor-3.jpg',
    location: 'Victoria Island, Lagos',
    bio: 'Contemporary menswear designer blending street style with traditional craftsmanship. Creating bold statements for the modern Nigerian man.',
    shopName: "Deji's Threads",
    yearsOfExperience: 8,
    specialties: ['Suit', 'Senator', 'Casual Wear', 'Isiagu'],
    portfolioImages: ['/portfolio-6.jpg', '/portfolio-1.jpg', '/portfolio-7.jpg'],
    pricing: {
      Suit: { min: 35000, max: 120000 },
      Senator: { min: 18000, max: 55000 },
      'Casual Wear': { min: 10000, max: 30000 },
      Isiagu: { min: 20000, max: 60000 },
    },
    rating: 4.6,
    reviewCount: 67,
    isVerified: true,
    createdAt: '2022-05-15',
    coverImage: '/portfolio-6.jpg',
  },
  {
    id: 'vendor-4',
    email: 'baba@fitnaija.com',
    fullName: 'Baba Tunde',
    phone: '+234 805 678 9012',
    role: 'vendor',
    avatar: '/vendor-4.jpg',
    location: 'Yaba, Lagos',
    bio: 'Third-generation master tailor preserving the art of traditional Nigerian menswear. From Agbada to complete native sets, every piece is handcrafted with ancestral techniques.',
    shopName: "Baba Tunde's Palace",
    yearsOfExperience: 35,
    specialties: ['Agbada', 'Native Wear', 'Kaftan', 'Aso Oke'],
    portfolioImages: ['/portfolio-2.jpg', '/portfolio-4.jpg', '/portfolio-7.jpg'],
    pricing: {
      Agbada: { min: 30000, max: 100000 },
      'Native Wear': { min: 15000, max: 50000 },
      Kaftan: { min: 10000, max: 35000 },
      'Aso Oke': { min: 40000, max: 120000 },
    },
    rating: 4.9,
    reviewCount: 203,
    isVerified: true,
    createdAt: '2015-08-10',
    coverImage: '/portfolio-2.jpg',
  },
  {
    id: 'vendor-5',
    email: 'zainab@fitnaija.com',
    fullName: 'Zainab Abdullahi',
    phone: '+234 806 789 0123',
    role: 'vendor',
    avatar: '/vendor-5.jpg',
    location: 'Ikoyi, Lagos',
    bio: 'Rising star in Nigerian fashion. Creating contemporary pieces that celebrate African heritage while embracing global trends. Sustainable and ethical practices.',
    shopName: 'Zainab Studio',
    yearsOfExperience: 5,
    specialties: ['Corporate Wear', 'Native Wear', 'Casual Wear', 'Kaftan'],
    portfolioImages: ['/portfolio-5.jpg', '/portfolio-3.jpg', '/portfolio-1.jpg'],
    pricing: {
      'Corporate Wear': { min: 20000, max: 50000 },
      'Native Wear': { min: 18000, max: 45000 },
      'Casual Wear': { min: 8000, max: 25000 },
      Kaftan: { min: 15000, max: 40000 },
    },
    rating: 4.5,
    reviewCount: 42,
    isVerified: false,
    createdAt: '2023-11-01',
    coverImage: '/portfolio-5.jpg',
  },
];

export const REVIEWS: Review[] = [
  { id: 'r1', vendorId: 'vendor-1', clientName: 'Emeka N.', rating: 5, comment: 'Adebayo delivered my Agbada in record time. The embroidery work is impeccable!', createdAt: '2024-03-15' },
  { id: 'r2', vendorId: 'vendor-1', clientName: 'Tunde K.', rating: 5, comment: 'Best senator wear I have ever owned. Perfect fit thanks to the AI measurement.', createdAt: '2024-03-10' },
  { id: 'r3', vendorId: 'vendor-1', clientName: 'Seyi A.', rating: 4, comment: 'Great craftsmanship. Would recommend for any traditional event.', createdAt: '2024-02-28' },
  { id: 'r4', vendorId: 'vendor-2', clientName: 'Chioma O.', rating: 5, comment: 'My wedding gown was absolutely stunning. Amaka understood my vision perfectly.', createdAt: '2024-03-20' },
  { id: 'r5', vendorId: 'vendor-2', clientName: 'Ngozi M.', rating: 5, comment: 'The Aso Oke set she made for my introduction ceremony was the talk of the event!', createdAt: '2024-03-05' },
  { id: 'r6', vendorId: 'vendor-4', clientName: 'Femi B.', rating: 5, comment: 'Baba Tunde is a living legend. His Agbada craftsmanship is unmatched in Lagos.', createdAt: '2024-03-18' },
];

export const ORDERS: Order[] = [
  {
    id: 'ord-1',
    clientId: 'client-1',
    vendorId: 'vendor-1',
    clientName: 'Chinedu Okonkwo',
    vendorName: "Adebayo's Atelier",
    clothingType: 'Agbada',
    fitType: 'Regular',
    fabricType: 'Aso Oke',
    deliveryDate: '2024-04-15',
    measurementProfile: {
      id: 'mp-1',
      name: 'My Profile',
      height: 178,
      chest: 104,
      waist: 88,
      hip: 102,
      shoulder: 42,
      sleeve: 62,
      neck: 40,
      thigh: 60,
      inseam: 78,
      isAI: true,
    },
    inspirationImages: ['/portfolio-2.jpg'],
    specialInstructions: 'Please use royal blue aso oke with gold embroidery. I want the traditional 3-piece set.',
    price: 45000,
    status: 'in_progress',
    createdAt: '2024-03-20',
    updatedAt: '2024-03-22',
  },
  {
    id: 'ord-2',
    clientId: 'client-1',
    vendorId: 'vendor-2',
    clientName: 'Chinedu Okonkwo',
    vendorName: 'Amaka Couture',
    clothingType: 'Native Wear',
    fitType: 'Fitted',
    fabricType: 'Ankara',
    deliveryDate: '2024-04-20',
    measurementProfile: {
      id: 'mp-2',
      name: 'Sister Profile',
      height: 165,
      chest: 90,
      waist: 72,
      hip: 96,
      shoulder: 38,
      sleeve: 58,
      neck: 34,
      thigh: 54,
      inseam: 70,
      isAI: false,
    },
    inspirationImages: ['/portfolio-5.jpg'],
    specialInstructions: 'Two-piece native set for my sister. Coral and teal color combination.',
    price: 35000,
    status: 'accepted',
    createdAt: '2024-03-25',
    updatedAt: '2024-03-26',
  },
  {
    id: 'ord-3',
    clientId: 'client-1',
    vendorId: 'vendor-4',
    clientName: 'Chinedu Okonkwo',
    vendorName: "Baba Tunde's Palace",
    clothingType: 'Senator',
    fitType: 'Slim Fit',
    fabricType: 'Cashmere',
    deliveryDate: '2024-05-01',
    measurementProfile: {
      id: 'mp-1',
      name: 'My Profile',
      height: 178,
      chest: 104,
      waist: 88,
      hip: 102,
      shoulder: 42,
      sleeve: 62,
      neck: 40,
      thigh: 60,
      inseam: 78,
      isAI: true,
    },
    inspirationImages: ['/portfolio-1.jpg'],
    specialInstructions: 'Navy blue cashmere senator with subtle embroidery. For my wedding.',
    price: 35000,
    status: 'pending',
    createdAt: '2024-03-28',
    updatedAt: '2024-03-28',
  },
];

export const CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'cm-1',
    orderId: 'ord-1',
    senderId: 'client-1',
    senderName: 'Chinedu Okonkwo',
    senderRole: 'client',
    content: 'Hello Adebayo, I just placed an order for an Agbada. Can you confirm you received it?',
    timestamp: '2024-03-20T10:30:00',
    isRead: true,
  },
  {
    id: 'cm-2',
    orderId: 'ord-1',
    senderId: 'vendor-1',
    senderName: 'Adebayo Johnson',
    senderRole: 'vendor',
    content: 'Good morning Chinedu! Yes, I received your order. The royal blue aso oke with gold embroidery sounds excellent. I have the fabric in stock.',
    timestamp: '2024-03-20T11:15:00',
    isRead: true,
  },
  {
    id: 'cm-3',
    orderId: 'ord-1',
    senderId: 'client-1',
    senderName: 'Chinedu Okonkwo',
    senderRole: 'client',
    content: 'That is great news! When do you think it will be ready?',
    timestamp: '2024-03-20T11:20:00',
    isRead: true,
  },
  {
    id: 'cm-4',
    orderId: 'ord-1',
    senderId: 'vendor-1',
    senderName: 'Adebayo Johnson',
    senderRole: 'vendor',
    content: 'I have started working on it already. Should be ready by the 15th as requested. I will send you progress photos soon.',
    timestamp: '2024-03-21T09:00:00',
    isRead: true,
  },
  {
    id: 'cm-5',
    orderId: 'ord-1',
    senderId: 'vendor-1',
    senderName: 'Adebayo Johnson',
    senderRole: 'vendor',
    content: 'Here is a photo of the embroidery pattern I have drawn. Let me know if you want any changes before I start stitching.',
    timestamp: '2024-03-22T14:30:00',
    isRead: false,
  },
];

export function getVendorById(id: string): Vendor | undefined {
  return VENDORS.find(v => v.id === id);
}

export function getOrdersByClient(clientId: string): Order[] {
  return ORDERS.filter(o => o.clientId === clientId);
}

export function getOrdersByVendor(vendorId: string): Order[] {
  return ORDERS.filter(o => o.vendorId === vendorId);
}

export function getReviewsByVendor(vendorId: string): Review[] {
  return REVIEWS.filter(r => r.vendorId === vendorId);
}

export function getChatMessages(orderId: string): ChatMessage[] {
  return CHAT_MESSAGES.filter(m => m.orderId === orderId);
}
