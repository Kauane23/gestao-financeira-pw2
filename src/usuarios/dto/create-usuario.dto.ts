import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, MaxLength, Matches } from 'class-validator';

export class CreateUsuarioDto {
  @IsNotEmpty({ message: 'O nome completo é obrigatório' })
  @MaxLength(200)
  nome_completo!: string;

  @IsNotEmpty({ message: 'O e-mail é obrigatório' })
  @IsEmail({}, { message: 'Informe um e-mail válido' })
  @MaxLength(200)
  email!: string;

  @Transform(({ value }) => String(value ?? '').replace(/\D/g, ''))
  @IsNotEmpty({ message: 'O campo CPF é obrigatório' })
  @Matches(/^\d{11}$/, { message: 'O CPF deve ter 11 números' })
  cpf!: string;

  @Transform(({ value }) => String(value ?? '').replace(/\D/g, ''))
  @Matches(/^\d{10,11}$/, {
    message: 'Telefone deve ter 10 ou 11 números (DDD + número)',
  })
  telefone!: string;

  @IsNotEmpty({ message: 'A senha é obrigatória' })
  @MaxLength(255)
  senha!: string;
}