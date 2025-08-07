import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { messages } from './cart.messages/cart.messages';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async addToCart(userId: number, inventoryId: number) {
    const userExists = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!userExists) {
      throw new BadRequestException('User does not exist');
    }

    const inventory = await this.prisma.inventory.findUnique({
      where: { inventory_id: inventoryId },
    });

    if (!inventory) {
      throw new NotFoundException(messages.CART_ITEM_NOT_FOUND);
    }
    if (inventory.isSold) {
      throw new BadRequestException(messages.CART_ITEM__ALREADY_SOLD);
    }

    const existing = await this.prisma.cart.findUnique({
      where: {
        userId_inventoryId: {
          userId,
          inventoryId,
        },
      },
    });

    if (existing) {
      throw new BadRequestException(messages.CART_ITEM_ALREADY_EXISTS);
    }

    await this.prisma.cart.create({
      data: {
        userId,
        inventoryId,
      },
    });
    return {
      messages: messages.CART_ITEM_ADDED,
    };
  }

  async removeCartItems(userId: number, inventoryId: number) {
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
      throw new BadRequestException(messages.CART_ITEM_NOT_FOUND);
    }

    if (cartItem.inventory?.isSold) {
      throw new BadRequestException(
        'This inventory has been sold and cannot be removed',
      );
    }

    await this.prisma.cart.delete({
      where: {
        userId_inventoryId: {
          userId,
          inventoryId,
        },
      },
    });

    return {
      messages: messages.CART_ITEM_REMOVED,
    };
  }

  async getUserCart(userId: number) {
    return this.prisma.cart.findMany({
      where: { userId },
      include: {
        inventory: true,
      },
    });
  }
}
