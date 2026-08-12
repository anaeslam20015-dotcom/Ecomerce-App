export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: Category;
  quantity?: string;
}

export interface Category {
  id: number;
  name: string;
  image: string;
}
