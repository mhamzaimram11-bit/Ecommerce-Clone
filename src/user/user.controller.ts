import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UsePipes,
  ValidationPipe,
  Req,
  ParseIntPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Patch('update')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ whitelist: true }))
  update(@Req() req, @Body() dto: UpdateUserDto) {
    const userId = req.user.id;
    return this.userService.updateDetails(userId, dto);
  }


 @Get('UserProfile')
  @UseGuards(JwtAuthGuard)
  getUserDetailsById(@Req() req: any) {
    const user = req.user as { id: number; email: string }; 
    return this.userService.getUserProfile(user.id);       
  }
}
