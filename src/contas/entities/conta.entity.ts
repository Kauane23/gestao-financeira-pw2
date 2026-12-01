import {BaseEntity,Column,Entity,JoinColumn,ManyToOne,PrimaryGeneratedColumn,} from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity';

@Entity('conta')
export class Conta extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id_conta' })
  id!: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  nome!: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  nome_instituicao!: string | null;

  @Column({ type: 'varchar', length: 100 })
  tipo!: string;

  @Column({ type: 'float', default: 0 })
  saldo_atual!: number;

  @Column({ type: 'int' })
  id_usuario_fk!: number;

  @ManyToOne(() => Usuario, { nullable: false })
  @JoinColumn({ name: 'id_usuario_fk' })
  usuario!: Usuario;
}
