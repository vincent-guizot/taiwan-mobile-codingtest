export type Category = 'HP' | 'Tablet' | 'Gadget';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  image: string;
  imageAlt: string;
  stock: number;
  badge?: string;
  color: string;
}

export type CartItems = Record<string, number>;

export interface CartLine {
  product: Product;
  quantity: number;
  lineTotal: number;
}

export interface CartSummary {
  lines: CartLine[];
  quantity: number;
  subtotal: number;
  shipping: number;
  total: number;
}
