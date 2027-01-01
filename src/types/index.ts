export type FeatureKey = 'natural-fabrics' | 'handcrafted-india' | 'fermented-indigo' | 'one-of-a-kind' | 'made-to-order' | 'worldwide-shipping';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  fabric: string;
}

export interface BagItem extends Product {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  role: 'admin' | 'standard';
}

export interface FeatureDetail {
  key: FeatureKey;
  title: string;
  summary: string;
  body: string;
}
