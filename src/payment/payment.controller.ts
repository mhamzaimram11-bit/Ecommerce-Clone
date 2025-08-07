import { Controller, Get, Post, Param, Req, UseGuards, UsePipes, ValidationPipe, ParseIntPipe } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';



@Controller('payment')
@UseGuards(JwtAuthGuard)
@UsePipes(new ValidationPipe({ whitelist: true }))
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

@Post('checkout/:inventoryId')
checkout(@Param('inventoryId', ParseIntPipe) inventoryId: number, @Req() req) {
  return this.paymentService.checkout(req.user.id, inventoryId);
}

@Get('status/:orderId')
getPaymentStatus(@Param('orderId') orderId: string) {
  return this.paymentService.getStatus(orderId);
}

}
