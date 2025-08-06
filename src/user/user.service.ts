import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async updateDetails(userId: number, dto: UpdateUserDto) {
    const existing = await this.prisma.userDetails.findUnique({ where: { userId } });

    if (!existing) {

      return this.prisma.userDetails.create({
        data: {
          userId,
          // email,
          fullName: dto.fullName || '',
          phone: dto.phone || '',
          userType:'buyer',
        },
      });
    }


    return this.prisma.userDetails.update({
      where: { userId },
      data: {
        ...dto,
      },
    });
  };



  async getUserProfile(userId: number) {
  const user = await this.prisma.user.findUnique({
    where: { id: userId },
    include: {
      details: true,
    },
  });

  if (!user) {
    throw new NotFoundException('User not found');
  }

  const data=   {  id: user.id,
    email: user.email,
    fullName: user.details?.fullName || '',
    phone: user.details?.phone || '',
    userType: user.details?.userType || '',
}
  return {
  data
  };
}}