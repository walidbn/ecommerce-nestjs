import { Controller, Post, Body, Param, Put, Delete, Get } from '@nestjs/common';
import { CatalogService } from './catalog.service';

@Controller('catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  // -----------------------
  // GET ALL CATALOG
  // -----------------------
  @Get()
  getCatalog() {
    return this.catalogService.getAll();
  }

  // -----------------------
  // CATEGORY CRUD
  // -----------------------
  @Post('category')
  createCategory(@Body() body) {
    return this.catalogService.createCategory(body);
  }
  
  @Put('category/:id')
  updateCategory(@Param('id') id: string, @Body() body: { name?: string; description?: string }) {
    return this.catalogService.updateCategory(id, body);
  }

  @Delete('category/:id')
  deleteCategory(@Param('id') id: string) {
    return this.catalogService.deleteCategory(id);
  }

  // -----------------------
  // PRODUCT CRUD
  // -----------------------
  @Post('product')
createProduct(@Body() body) {
  return this.catalogService.createProduct(body);
}

  @Put('product/:id')
  updateProduct(@Param('id') id: string, @Body() body: { name?: string; price?: number; stock?: number }) {
    return this.catalogService.updateProduct(id, body);
  }

  @Delete('product/:id')
  deleteProduct(@Param('id') id: string) {
    return this.catalogService.deleteProduct(id);
  }

  // -----------------------
  // LINK / UNLINK
  // -----------------------
  @Post('link/product/:productId/category/:categoryId')
  linkProductToCategory(@Param('productId') productId: string, @Param('categoryId') categoryId: string) {
    return this.catalogService.linkProductToCategory(productId, categoryId);
  }

  @Post('unlink/product/:productId/category/:categoryId')
  unlinkProductFromCategory(@Param('productId') productId: string, @Param('categoryId') categoryId: string) {
    return this.catalogService.unlinkProductFromCategory(productId, categoryId);
  }
}
