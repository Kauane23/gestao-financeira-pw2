import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { MovimentacoesService } from './movimentacoes.service';
import { MovimentacoesController } from './movimentacoes.controller';
import { Conta } from '../contas/entities/conta.entity';
import { Categoria } from '../categorias/entities/categoria.entity';

// Roda antes de qualquer tela de movimentações e deixa as listas disponíveis para a tela
async function carregarListas(req: Request, res: Response, next: NextFunction) {
  try {
    res.locals.contas = await Conta.find({
      select: { id: true, nome: true, nome_instituicao: true },
    });
    res.locals.categorias = await Categoria.find({
      select: { id: true, nome: true },
    });
    next();
  } catch (erro) {
    next(erro);
  }
}

@Module({
  controllers: [MovimentacoesController],
  providers: [MovimentacoesService],
})
export class MovimentacoesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(carregarListas).forRoutes(MovimentacoesController);
  }
}
