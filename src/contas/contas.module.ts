import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { ContasService } from './contas.service';
import { ContasController } from './contas.controller';
import { Usuario } from '../usuarios/entities/usuario.entity';

// Roda antes de qualquer tela de contas e deixa a lista de usuários disponível para a tela
async function carregarUsuarios(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    res.locals.usuarios = await Usuario.find({
      select: { id: true, nome_completo: true },
    });
    next();
  } catch (erro) {
    next(erro);
  }
}

@Module({
  controllers: [ContasController],
  providers: [ContasService],
})
export class ContasModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(carregarUsuarios).forRoutes(ContasController);
  }
}
