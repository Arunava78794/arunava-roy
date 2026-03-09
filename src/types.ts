export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Running' | 'Basketball' | 'Lifestyle' | 'Skateboarding';
  image: string;
  details: string[];
  colors: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export type Category = Product['category'] | 'All';
