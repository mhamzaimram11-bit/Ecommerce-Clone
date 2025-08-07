import { Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('cart')
@UseGuards(JwtAuthGuard)
@UsePipes(new ValidationPipe({ whitelist: true }))
export class CartController {
  constructor(private readonly cartService: CartService) {}


@Post('add/:itemId')
addToCart(@Param('itemId', ParseIntPipe) inventoryId: number, @Req() req) {
  return this.cartService.addToCart(req.user.id, inventoryId);
}

@Post('remove/:itemId')
removeToCart(@Param('itemId', ParseIntPipe) inventoryId: number, @Req() req) {
  return this.cartService.removeCartItems(req.user.id, inventoryId);
}

@Get('items')
getAllItems(@Req() req){
  return this.cartService.getUserCart(req.user.id)
}
}
