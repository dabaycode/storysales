export type ProductPrice = {
  id: string;
  unitAmount: number;
  currency: string;
  interval: string;
};

export type ProductFeature = {
  name: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  prices: ProductPrice[];
  features: ProductFeature[];
};

export interface ProductsState {
  products: Product[];
  isPlansModalOpen?: boolean;
  status: 'idle' | 'loading' | 'loaded';
}
