export enum Gender {
  MALE = 'Men',
  FEMALE = 'Women',
  UNISEX = 'Unisex'
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  gender: Gender;
  scentType: string; // e.g., Woody, Floral, Fresh
  description: string;
  imageUrl: string;
  inStock: boolean;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface StoreInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: {
    [key: string]: string;
  };
  coords: {
    lat: number;
    lng: number;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: Date;
}

export enum ViewState {
  HOME = 'HOME',
  SHOP = 'SHOP',
  PRODUCT = 'PRODUCT',
  CONTACT = 'CONTACT',
  CART = 'CART',
  ADMIN = 'ADMIN'
}
