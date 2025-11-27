import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatalogModule } from './catalog/catalog.module';
import { CartModule } from './cart/cart.module';

@Module({
  imports: [CatalogModule, CartModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
