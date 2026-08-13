export type ProductCategory = 
  | 'all'
  | 'charging'
  | 'audio'
  | 'wearables'
  | 'car'
  | 'cables_hubs'
  | 'protection';

export interface ProductColor {
  name: string;
  hex: string;
  imageUrl: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  categoryName: string;
  badge?: 'HOT' | 'NEW' | 'SELECTED' | 'PRO' | 'BESTSELLER';
  price: number; // Retail reference price in USD
  wholesalePriceTiers: {
    minQty: number;
    pricePerUnit: number;
  }[];
  moq: number; // Minimum order quantity for wholesale
  rating: number;
  reviewsCount: number;
  coverImage: string;
  gallery: string[];
  colors: ProductColor[];
  highlights: string[];
  specs: ProductSpec[];
  packageDetails: {
    dimensions: string;
    weight: string;
    cartonQty: number;
    cartonWeight: string;
    cartonVolume: string;
  };
  certification: string[];
  inStock: boolean;
  featured?: boolean;
}

export interface InquiryItem {
  product: Product;
  selectedColor: ProductColor;
  quantity: number;
}

export interface VerificationResult {
  code: string;
  isValid: boolean;
  productName?: string;
  sku?: string;
  batchNumber?: string;
  productionDate?: string;
  factoryCode?: string;
  queryCount: number;
  firstQueryTime?: string;
  message: string;
}
