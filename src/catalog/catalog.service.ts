import { Injectable, NotFoundException } from '@nestjs/common';
import { Category } from './category.entity';
import { Product } from './product.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class CatalogService {
  private categories: Category[] = [];
  private products: Product[] = [];

  
  // Catégorie CRUD 
  
  createCategory(data: { name: string; description: string }) {
    const category = {
      id: randomUUID(),
      name: data.name,
      description: data.description,
      subcategories: [],
      products: [],
    };
    this.categories.push(category);
    return category;
  }
  updateCategory(id: string, data: Partial<Category>) {
    const category = this.findCategory(id);
    Object.assign(category, data);
    return category;
  }

  deleteCategory(id: string) {
    this.categories = this.categories.filter(c => c.id !== id);
    return { message: 'Category deleted' };
  }

  findCategory(id: string): Category {
    const category = this.categories.find(c => c.id === id);
    if (!category) throw new NotFoundException('Category not found');
    return category;
  }

  
  // Produit CRUD
 
  createProduct(data: { name: string; price: number; stock: number }) {
    const product = {
      id: randomUUID(),
      name: data.name,
      price: data.price,
      stock: data.stock,
    };
    this.products.push(product);
    return product;
  }
  

  updateProduct(id: string, data: Partial<Product>) {
    const product = this.findProduct(id);
    Object.assign(product, data);
    return product;
  }

  deleteProduct(id: string) {
    this.products = this.products.filter(p => p.id !== id);
    return { message: 'Product deleted' };
  }

  findProduct(id: string): Product {
    const product = this.products.find(p => p.id === id);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  
  
  
  linkProductToCategory(productId: string, categoryId: string) {
    const product = this.findProduct(productId);
    const category = this.findCategory(categoryId);
  
    category.products.push(product);
    return category;
  }
  
  unlinkProductFromCategory(productId: string, categoryId: string) {
    const category = this.findCategory(categoryId);
    category.products = category.products.filter(p => p.id !== productId);
    return category;
  }
  

  linkSubcategory(parentId: string, childId: string) {
    const parent = this.findCategory(parentId);
    const child = this.findCategory(childId);

    parent.subcategories.push(child);
    return parent;
  }
  getAll() {
    return {
      categories: this.categories,
      products: this.products,
    };
  }
  
}


