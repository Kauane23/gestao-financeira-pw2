import { Injectable } from '@nestjs/common';
import { Conta } from './entities/conta.entity';
import { Usuario } from '../usuarios/entities/usuario.entity';
import { CreateContaDto } from './dto/create-conta.dto';
import { UpdateContaDto } from './dto/update-conta.dto';
import { Movimentacoes } from '../movimentacoes/movimentacoes.entity';

@Injectable()
export class ContasService {
  async create(dados: CreateContaDto): Promise<Conta> {
    await this.conferirUsuario(dados.id_usuario_fk);

    const conta = Conta.create({ ...dados });
    return conta.save();
  }

  // relations: traz junto o usuário dono de cada conta (para mostrar o nome na lista)
  async findAll() {
    const contas = await Conta.find({ relations: { usuario: true } });
    const movimentacoes = await Movimentacoes.find();

    return contas.map((conta) => {
      let saldo = 0; // o saldo vem só das movimentações

      for (const m of movimentacoes) {
        if (Number(m.id_conta_fk) !== conta.id) continue;
        saldo += m.tipo === 'receita' ? Number(m.valor) : -Number(m.valor);
      }

      // arredonda para evitar 1899.9999999
      return Object.assign(conta, {
        saldo_calculado: Math.round(saldo * 100) / 100,
      });
    });
  }
  findOne(id: number): Promise<Conta | null> {
    return Conta.findOne({ where: { id } });
  }

  async update(id: number, dados: UpdateContaDto): Promise<Conta | null> {
    const conta = await this.findOne(id);
    if (!conta) return null;

    if (dados.id_usuario_fk !== undefined) {
      await this.conferirUsuario(dados.id_usuario_fk);
    }

    Object.assign(conta, { ...dados });
    return conta.save();
  }

  async remove(id: number): Promise<boolean> {
    const conta = await this.findOne(id);
    if (!conta) return false;

    await conta.remove();
    return true;
  }

  // Usuários que aparecem na lista de escolha do formulário
  listarUsuarios(): Promise<Usuario[]> {
    return Usuario.find();
  }

  // Confere se o usuário escolhido existe. Se não existir, para aqui com uma mensagem clara.
  private async conferirUsuario(id: number): Promise<void> {
    const usuario = await Usuario.findOne({ where: { id } });

    if (!usuario) {
      throw new Error(
        'Usuário não encontrado. Volte e escolha outro na lista.',
      );
    }
  }
}
