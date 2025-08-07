import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { randomUUID } from 'crypto';

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

async checkout(userId: number, inventoryId: number) {
  const orderId = randomUUID();

  const cartItem = await this.prisma.cart.findUnique({
    where: {
      userId_inventoryId: {
        userId,
        inventoryId,
      },
    },
    include: {
      inventory: true,
    },
  });

  if (!cartItem) {
    throw new BadRequestException('Item not found in your cart');
  }

  const amount = cartItem.inventory.price??0;

  const payment = await this.prisma.payment.create({
    data: {
      userId,
      orderId,
      amount,
      status: 'IN_PROGRESS',
    },
  });

  await this.prisma.inventory.update({
    where: { inventory_id: inventoryId },
    data: { isSold: true },
  });

  await this.prisma.cart.deleteMany({
    where: {
      inventoryId,
      NOT: { userId },
    },
  });

  return {
    message: 'Payment initiated',
    orderId: payment.orderId,
  };
}

  async getStatus(orderId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { orderId },
    });
    if (!payment) throw new NotFoundException('Payment not found');

    return { status: payment.status };
  }
}
