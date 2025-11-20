
export type Language = 'en' | 'zh';

export enum StyleCategory {
  CASUAL = 'casual',
  BUSINESS = 'business',
  NIGHT_OUT = 'night_out'
}

export interface Product {
  id: string;
  nameEn: string;
  nameZh: string;
  price: string;
  imageUrl: string;
  descriptionEn?: string;
  descriptionZh?: string;
  storeNameEn?: string;
  storeNameZh?: string;
  distance?: string;
}

export interface GeneratedOutfit {
  id: string;
  category: StyleCategory;
  imageUrl: string; // Base64 data URL
  originalPrompt: string;
  matchedProducts: Product[];
}

export interface UploadedImage {
  base64: string;
  mimeType: string;
}

export type LoadingState = 'idle' | 'analyzing' | 'generating' | 'editing';
