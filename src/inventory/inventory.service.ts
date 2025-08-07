import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateInventoryDto, UpdateInventoryDto } from './dto/inventory.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserType } from 'prisma/databases';
import { messages } from './inevntory.messages';

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService) {}

  async createInventory(
    userId: number,
    userType: string,
    dto: CreateInventoryDto,
  ) {
    if (userType !== UserType.ADMIN) {
      throw new ForbiddenException(messages.ADMIN_RESTRICTIONS);
    }

    const data = await this.prisma.inventory.create({
      data: {
        ...dto,
        createdById: userId,
        pictureUrl: dto.pictureUrl,
      },
    });
    return {
      data,
      messages: messages.INVENTORY_CREATED,
    };
  }

  async getInventories() {
    const data = await this.prisma.inventory.findMany({
      include: {
        createdBy: {
          select: {
            userType: true,
            id: true,
          },
        },
      },
    });

    return {
      data,
      messages: messages.INVENTORY_FETCHED,
    };
  }

  async updateInventory(
    inventory_id: number,
    userType: string,
    dto: UpdateInventoryDto,
  ) {
    if (userType !== UserType.ADMIN) {
      throw new ForbiddenException(messages.ADMIN_RESTRICTIONS_UPDATE);
    }

    const exisingInventory = await this.prisma.inventory.findUnique({
      where: { inventory_id: inventory_id },
    });
    if (!exisingInventory) {
      throw new NotFoundException(messages.INVENTORY_NOY_FOUND);
    }
    const data = await this.prisma.inventory.update({
      where: { inventory_id: inventory_id },
      data: dto,
      select: {
        inventory_id: true,
        inventoryName: true,
        updatedAt: true,
        pictureUrl: true,
        description: true,
        price: true,
        createdBy: {
          select: {
            id: true,
            userType: true,
          },
        },
      },
    });

    return {
      data,
      messges: messages.INVENTORY_UPDATED,
      updateAt: new Date(),
    };
  }

  async deleteInventory(inventory_id: number, userType: string) {
    if (userType !== UserType.ADMIN) {
      throw new ForbiddenException(messages.ADMIN_RESTRICTIONS_DELETE);
    }
    const inventory = await this.prisma.inventory.findUnique({
      where: { inventory_id },
    });
    if (!inventory) throw new NotFoundException(messages.INVENTORY_NOY_FOUND);

    const data = await  this.prisma.inventory.delete({ where: { inventory_id } })
    
    return{
      
      messages: messages.INVENTORY_DELETED
    };
  }
}
