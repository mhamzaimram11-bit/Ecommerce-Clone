import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
  UsePipes,
  ValidationPipe,
  ParseIntPipe,
} from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { CreateInventoryDto, UpdateInventoryDto } from './dto/inventory.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('inventory')
@UseGuards(JwtAuthGuard)
@UsePipes(new ValidationPipe({ whitelist: true }))
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post('create')
  create(@Req() req, @Body() dto: CreateInventoryDto) {
    return this.inventoryService.createInventory(
      req.user.id,
      req.user.userType,
      dto,
    );
  }

  @Get('all')
  getAllInventories() {
    return this.inventoryService.getInventories();
  }

  @Patch('update/:inventoryId')
  upadateInventory(
    @Param('inventoryId', ParseIntPipe) inventory_id: number,
    @Req() req,
    @Body() dto: UpdateInventoryDto,
  ) {
    return this.inventoryService.updateInventory(
      inventory_id,
      req.user.userType,
      dto,
    );
  }

  @Delete('delete/:inventoryId')
  deleteInventory(
    @Param('inventoryId', ParseIntPipe) inventory_id: number,
    @Req() req,
  ) {
    return this.inventoryService.deleteInventory(
      inventory_id,
      req.user.userType,
    );
  }
}
