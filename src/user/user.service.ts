import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserType } from 'prisma/databases';
import { messages } from './user.messages/user.messages';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async updateDetails(userId: number, dto: UpdateUserDto) {
    const existing = await this.prisma.userdetails.findUnique({
      where: { userId },
    });

    if (!existing) {
      // const user = await this.prisma.user.findUnique({
      //   where: { id: userId },
      //   select: { email: true },
      // });

      await this.prisma.userdetails.create({
        data: {
          userId,
          fullName: dto.fullName || '',
          phone: dto.phone || '',
          userType: UserType.USER,
          updatedAt: new Date(),
        },
      });
    } else {
      await this.prisma.userdetails.update({
        where: { userId },
        data: {
          fullName: dto.fullName ?? existing.fullName,
          phone: dto.phone ?? existing.phone,
          updatedAt: new Date(),
        },
      });
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { email: true },
    });

    const details = await this.prisma.userdetails.findUnique({
      where: { userId },
    });

const data = {
     userId,
      email: user?.email,
      fullName: details?.fullName || '',
      phone: details?.phone || '',
      userType: details?.userType ,
}

    return {
      data,
      message: messages.USER_UPDATED,
    }
  }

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

    const data = {
      id: user.id,
      email: user.email,
      fullName: user.details?.fullName || '',
      phone: user.details?.phone || '',
      userType: user.details?.userType || '',
    };
    return {
      data,
    };
  }
}
