export class CartItem {
    productId: string;
    quantity: number;
  }
  
  export class Cart {
    id: string;
    items: CartItem[] = [];
  }
  