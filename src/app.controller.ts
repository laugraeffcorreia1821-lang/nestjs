import { Controller, Post, Body } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Controller('users')
export class AppController {
  @Post()
  async createUser(@Body() data: { name: string; email: string }) {
    return prisma.user.create({
      data,
    });
  }
}
