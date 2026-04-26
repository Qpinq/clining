export interface Order {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  date?: string;
  comment?: string;
  serviceType: string;
  propertyType: string;
  area: number;
  cleaningType: string;
  extraServices: string[];
  frequency: string;
  totalPrice: number;
  status: 'new' | 'processing' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: string;
  name: string;
  description?: string;
  priceFrom?: number;
  priceTo?: number;
  pricePerM2?: number;
  icon?: string;
  category: string;
  isActive: boolean;
}

export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
  image?: string;
  isPublished: boolean;
  createdAt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description?: string;
  beforeImage: string;
  afterImage: string;
  category: string;
  area?: number;
  address?: string;
  cleaningType?: string;
}

export interface CalculatorState {
  propertyType: string;
  area: number;
  cleaningType: string;
  extraServices: string[];
  frequency: string;
  totalPrice: number;
}
