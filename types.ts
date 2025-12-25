export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number; // For discounts
  image: string;
  category: string;
  weight: string;
  rating: number;
  isHit?: boolean;
  isNew?: boolean;
  calories?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: any; // We will use lucide-react components
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserProfile {
  name: string;
  points: number;
  cardNumber: string;
  favoriteProducts: string[];
}

export type Tab = 'home' | 'catalog' | 'ai' | 'cart' | 'profile';