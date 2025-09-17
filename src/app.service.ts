import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma';

const prisma = new PrismaClient();

@Injectable()
export class AppService {
  async cadastrarUsuario(nome: string, email: string) {
    return prisma.usuario.create({
      data: {nome,email},
    });
  }
}

