import { Controller, Post, Body, Param, Put, Delete, Get } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  
  // Créer panier
  
  @Post()
  createCart() {
    return this.cartService.createCart();
  }


  // Ajouter produit au panier
  
  @Post(':cartId/add')
  addProduct(
    @Param('cartId') cartId: string,
    @Body() body: { productId: string; quantity: number },
  ) {
    return this.cartService.addProduct(cartId, body.productId, body.quantity);
  }

  
  // Mettre à jour la quantité du  produit dans le panier 
  
  @Put(':cartId/update')
  updateProduct(
    @Param('cartId') cartId: string,
    @Body() body: { productId: string; quantity: number },
  ) {
    return this.cartService.updateProduct(cartId, body.productId, body.quantity);
  }


  // Supprimer produit du panier

  @Delete(':cartId/remove/:productId')
  removeProduct(
    @Param('cartId') cartId: string,
    @Param('productId') productId: string,
  ) {
    return this.cartService.removeProduct(cartId, productId);
  }

 
  // Montant total du panier

  @Get(':cartId/total')
  getTotal(
    @Param('cartId') cartId: string,
    @Body() body: { products: any[] }, // Liste des produits (catalog)
  ) {
    // total = somme (prix produit × quantité)
    return this.cartService.getTotal(cartId, body.products);
  }
}
