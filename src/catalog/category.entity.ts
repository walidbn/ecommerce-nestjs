import { Product } from './product.entity';

export class Category {
  id: string;
  name: string;
  description: string;

  subcategories: Category[] = [];
  products: Product[] = [];
}
