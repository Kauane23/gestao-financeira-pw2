import { Controller, Get, Query, Render } from '@nestjs/common';
import { Movimentacoes } from './movimentacoes/movimentacoes.entity';

@Controller()
export class AppController {
  @Get()
  @Render('inicial')
  async getInicial(@Query('mes') mes?: string): Promise<object> {
    // mês escolhido (formato 2026-12). Se não vier nada, usa o mês atual
    const hoje = new Date();
    const mesAtual = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}`;
    const mesEscolhido = mes && /^\d{4}-\d{2}$/.test(mes) ? mes : mesAtual;

    const movimentacoes = await Movimentacoes.find();

    // só as movimentações daquele mês
    const doMes = movimentacoes.filter((m) => {
      const data =
        m.data_movimentacao instanceof Date
          ? m.data_movimentacao.toISOString()
          : String(m.data_movimentacao);
      return data.slice(0, 7) === mesEscolhido;
    });

    const totalReceitas = doMes
      .filter((m) => m.tipo === 'receita')
      .reduce((soma, m) => soma + Number(m.valor), 0);

    const totalDespesas = doMes
      .filter((m) => m.tipo === 'despesa')
      .reduce((soma, m) => soma + Number(m.valor), 0);

    
    const saldoTotal = movimentacoes.reduce(
      (soma, m) =>
        soma + (m.tipo === 'receita' ? Number(m.valor) : -Number(m.valor)),
      0,
    );

    return {
      titulo: 'Home',
      totalReceitas,
      totalDespesas,
      saldoTotal,
      mes: mesEscolhido,
    };
  }
}
