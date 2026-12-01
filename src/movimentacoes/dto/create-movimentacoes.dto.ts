import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min, IsIn } from 'class-validator';

export class CreateMovimentacoesDto {
  @IsNotEmpty({ message: 'O campo valor é obrigatório' })
  valor!: number;

  @IsNotEmpty({ message: 'O campo data é obrigatório' })
  data_movimentacao!: Date;

  @IsOptional()
  @IsString({ message: 'A descrição deve ser um texto.' })
  descricao?: string;

  @Type(() => Number)
  @IsInt({ message: 'Informe uma conta válida' })
  @Min(1, { message: 'O campo conta é obrigatório' })
  id_conta_fk!: number;

  @Type(() => Number)
  @IsInt({ message: 'Informe uma categoria válida' })
  @Min(1, { message: 'O campo categoria é obrigatório' })
  id_categoria_fk!: number;

  @IsIn(['receita', 'despesa'], {
    message: 'Selecione se é receita ou despesa',
  })
  tipo!: string;
}
