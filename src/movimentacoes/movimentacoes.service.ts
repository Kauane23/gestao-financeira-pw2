import { Injectable } from '@nestjs/common';
import { Movimentacoes } from './movimentacoes.entity';
import { CreateMovimentacoesDto } from './dto/create-movimentacoes.dto';
import { Conta } from '../contas/entities/conta.entity';
import { Categoria } from '../categorias/entities/categoria.entity';

@Injectable()
export class MovimentacoesService {
  async findAll(): Promise<Movimentacoes[]> {
    // relations: traz junto a conta e a categoria, para mostrar os nomes na lista
    let movimentacoes = await Movimentacoes.find({
      relations: { conta: true, categoria: true },
    });

    return movimentacoes;
  }

  async findOne(_id: number): Promise<Movimentacoes | null> {
    return Movimentacoes.findOne({
      where: { id: _id },
    });
  }

  async create(dados: CreateMovimentacoesDto): Promise<Movimentacoes> {
    await this.conferirRelacoes(dados.id_conta_fk, dados.id_categoria_fk);

    const movimentacao = Movimentacoes.create({ ...dados });

    return movimentacao.save();
  }

  async update(
    id: number,
    dados: CreateMovimentacoesDto,
  ): Promise<Movimentacoes | null> {
    const movimentacao = await this.findOne(id);

    if (!movimentacao) return null;

    await this.conferirRelacoes(dados.id_conta_fk, dados.id_categoria_fk);

    Object.assign(movimentacao, { ...dados });

    return movimentacao.save();
  }

  async remove(id: number): Promise<boolean> {
    const movimentacao = await this.findOne(id);

    if (!movimentacao) return false;

    await movimentacao.remove();

    return true;
  }

  // Confere se a conta e a categoria escolhidas existem. Se não, para aqui com uma mensagem clara.
  private async conferirRelacoes(
    idConta: number,
    idCategoria: number,
  ): Promise<void> {
    const conta = await Conta.findOne({ where: { id: idConta } });

    if (!conta) {
      throw new Error('Conta não encontrada. Volte e escolha outra na lista.');
    }

    const categoria = await Categoria.findOne({ where: { id: idCategoria } });

    if (!categoria) {
      throw new Error(
        'Categoria não encontrada. Volte e escolha outra na lista.',
      );
    }
  }
}
