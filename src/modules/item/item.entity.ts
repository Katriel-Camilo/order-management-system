import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Company } from '../company/company.entity';

@Entity('ITEM')
export class Item {
  @PrimaryGeneratedColumn('increment', { name: 'itemId' })
  itemId: number;

  @Column({ name: 'name', unique: true, type: 'varchar', nullable: false })
  username: string;

  @Column({ name: 'price', type: 'integer', nullable: false, default: 0 })
  price: number;

  //Por enquanto sem single tenant
  @ManyToOne(() => Company, { nullable: false })
  @JoinColumn({ name: 'companyId' })
  company: Company;
}
