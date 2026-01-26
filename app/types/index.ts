export interface User {
  id: string;
  name: string;
  location: string;
  category: TradeCategory;
  subcategory: string;
  experience: number;
  language: string;
  type: 'vendor' | 'customer';
  rating: number;
  isOnline: boolean;
  profileComplete: boolean;
}

export interface VendorProfile extends User {
  products: Product[];
  currentPrices: Record<string, number>;
  availability: string;
  deliveryOptions: string[];
  paymentMethods: string[];
  businessHours: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  unit: string;
  quality: 'premium' | 'standard' | 'economy';
  quantity: number;
  description: string;
  images: string[];
  vendorId: string;
}

export interface TradeCategory {
  id: string;
  name: string;
  nameHindi: string;
  icon: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  nameHindi: string;
  priceFactors: string[];
}

export interface VoiceMessage {
  id: string;
  userId: string;
  audioBlob?: Blob;
  transcript: string;
  language: string;
  timestamp: Date;
  processed: boolean;
  intent?: MessageIntent;
}

export interface MessageIntent {
  type: 'inquiry' | 'negotiation' | 'confirmation' | 'registration';
  product?: string;
  quantity?: number;
  priceRange?: [number, number];
  location?: string;
  urgency?: 'low' | 'medium' | 'high';
}

export interface Deal {
  id: string;
  vendorId: string;
  customerId: string;
  product: Product;
  quantity: number;
  agreedPrice: number;
  status: 'negotiating' | 'confirmed' | 'completed' | 'cancelled';
  messages: VoiceMessage[];
  createdAt: Date;
  confirmedAt?: Date;
}

export interface MarketData {
  product: string;
  region: string;
  averagePrice: number;
  priceRange: [number, number];
  trend: 'rising' | 'falling' | 'stable';
  competitionLevel: number;
  demandLevel: number;
  lastUpdated: Date;
}