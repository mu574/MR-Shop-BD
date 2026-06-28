export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  category: string;
  rating?: number;
  reviewsCount?: number;
  isAvailable: boolean;
  features?: string[];
}

export interface CheckoutForm {
  name: string;
  quantity: number;
  phone: string;
  address: string;
}
