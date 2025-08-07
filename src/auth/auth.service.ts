import { Injectable, UnauthorizedException } from '@nestjs/common';
import { messages } from './auth.messages/auth.message';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { PrismaService } from 'src/prisma/prisma.service';
import { SignupDto } from './auth.dto/auth.dto';
import {  UserType } from 'prisma/databases';


@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async signup(dto: SignupDto) {
    const { email, password, fullName } = dto;
    const exisingUser = await this.prisma.user.findUnique({ where: { email } });

    if (exisingUser) {
      throw new UnauthorizedException(messages.USER_EMAIL_EXISTS);
    }
    const hashedPassword = await bcrypt.hash(password, 10);
const userType = email.endsWith('@krank.com')
  ? UserType.ADMIN
  : UserType.USER;
  
    const newUser = await this.prisma.user.create({
      data: {
        id: undefined,
        fullName,
        email,
        password: hashedPassword,
        userType: userType
      },
    });

    
    return { message: messages.USER_CREATED, data: newUser };
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new UnauthorizedException(messages.USER_NOT_FOUND);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException(messages.INVALID_PASSWORD);
    }

    if (!process.env.JWT_SECRET) {
      throw new Error(messages.JWT_SECRET_UNDEFINED);
    }

    const existingUser = await this.prisma.userdetails.findUnique({
      where: { userId: user.id },
    });
    if (!existingUser) {
      await this.prisma.userdetails.create({
        data: {
          userId: user.id,
          fullName: user.fullName,
          phone: '',
          userType: user.userType,
          updatedAt: new Date()
        },
      });
    }
    const token = jwt.sign(
      { id: user.id, email: user.email, userType: user.userType },
      process.env.JWT_SECRET,
    );
const data = {
      UserId: user.id,
      Access_token: token,
      email: user.email,
      fullName: user.fullName,
      date: new Date(),
      userType: user.userType,
}
    return {
    data,  message: messages.LOGIN_SUCCESS,
    };
  }
}
