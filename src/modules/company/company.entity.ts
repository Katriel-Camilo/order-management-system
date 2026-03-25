import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../user/user.entity';

@Entity('COMPANY')
export class Company {
  @PrimaryGeneratedColumn('increment', { name: 'companyId' })
  companyId: number;

  @Column({ name: 'companyName', unique: true, nullable: false })
  companyName: string;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'ownerId' })
  owner: User;

  //Implement company address with some google maps API
}
