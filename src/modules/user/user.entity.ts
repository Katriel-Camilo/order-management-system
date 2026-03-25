import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserRole } from './types/user-role.type';

@Entity('USER')
export class User {
  @PrimaryGeneratedColumn('increment', { name: 'userId' })
  userId: number;

  @Column({ name: 'username', unique: true, type: 'text', nullable: false })
  username: string;

  @Column({ name: 'password', type: 'text', nullable: false })
  password: string;

  @Column({
    name: 'role',
    type: 'text',
    nullable: true,
    default: false,
  })
  role: UserRole | null;
}
