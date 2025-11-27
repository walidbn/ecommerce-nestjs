import { Injectable, NotFoundException } from '@nestjs/common';
import { Cart, CartItem } from './cart.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class CartService {
  private carts: Cart[] = [];

  createCart() {
    const cart = { id: randomUUID(), items: [] };
    this.carts.push(cart);
    return cart;
  }

  addProduct(cartId: string, productId: string, quantity: number) {
    const cart = this.findCart(cartId);

    const item = cart.items.find(i => i.productId === productId);
    if (item) item.quantity += quantity;
    else cart.items.push({ productId, quantity });

    return cart;
  }

  updateProduct(cartId: string, productId: string, quantity: number) {
    const cart = this.findCart(cartId);
    const item = cart.items.find(i => i.productId === productId);

    if (!item) throw new NotFoundException("Product not in cart");

    item.quantity = quantity;
    return cart;
  }

  removeProduct(cartId: string, productId: string) {
    const cart = this.findCart(cartId);
    cart.items = cart.items.filter(i => i.productId !== productId);
    return cart;
  }

  getTotal(cartId: string, products: any[]) {
    const cart = this.findCart(cartId);

    let total = 0;
    for (const item of cart.items) {
      const product = products.find(p => p.id === item.productId);
      if (product) total += product.price * item.quantity;
    }

    return { cartId, total };
  }

  private findCart(id: string): Cart {
    const cart = this.carts.find(c => c.id === id);
    if (!cart) throw new NotFoundException('Cart not found');
    return cart;
  }
}
