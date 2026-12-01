import {BaseEntity,Column,Entity,JoinColumn,ManyToOne,PrimaryGeneratedColumn,} from 'typeorm';
import { Conta } from '../contas/entities/conta.entity';
import { Categoria } from '../categorias/entities/categoria.entity';

@Entity('movimentacao')
export class Movimentacoes extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id_movimentacao' })
  id!: number;

  @Column({ type: 'float' })
  valor!: number;

  @Column({ type: 'date' })
  data_movimentacao!: Date;

  @Column({ type: 'text', nullable: true })
  descricao!: string | null;

  @Column({ type: 'int' })
  id_conta_fk!: number;

  @Column({ type: 'int' })
  id_categoria_fk!: number;

  @ManyToOne(() => Conta, { nullable: false })
  @JoinColumn({ name: 'id_conta_fk' })
  conta!: Conta;

  @ManyToOne(() => Categoria, { nullable: false })
  @JoinColumn({ name: 'id_categoria_fk' })
  categoria!: Categoria;
  
  @Column({ type: 'varchar', length: 10, default: 'despesa' })
  tipo!: string;
}
