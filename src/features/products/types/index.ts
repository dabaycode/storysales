import { AppPlan } from '@features/user/types';

export type ProductPrice = {
  id: string;
  unitAmount: number;
  currency: string;
  interval: string;
};

export type ProductTier = {
  flatAmount: number;
  upTo: number;
  upFrom?: number;
};

export type ProductFeature = {
  name: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  defaultPrice?: {
    id: string;
    unitAmount: number;
    currency: string;
    interval: string;
  };
  tiers?: ProductTier[];
  prices?: ProductPrice[];
  features: ProductFeature[];
  isDisabledForSoon?: boolean;
};

export interface ProductsState {
  products: Product[];
  plansModalType?: 'create' | 'update';
  status: 'idle' | 'loading' | 'loaded';
  downgradablePlan?: {
    plan: AppPlan;
    priceId: string;
  };
}
