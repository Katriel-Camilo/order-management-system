import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../user/user.entity';
import { OrderItem } from './order-item.entity';
import { OrderStatus } from './types/order-status.type';
import { Company } from '../company/company.entity';

@Entity('ORDER')
export class Order {
  @PrimaryGeneratedColumn('increment', { name: 'orderId' })
  orderId: number;

  @Column({ name: 'status', type: 'text', nullable: false })
  status: OrderStatus;

  @Column({ name: 'ammount', type: 'integer', nullable: false })
  amount: number;

  @CreateDateColumn({ type: 'text' })
  createdAt: Date;

  @ManyToOne(() => User, { nullable: false })
  user: User;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.order)
  orderItems: OrderItem[];

  //Por enquanto sem single tenant
  @ManyToOne(() => Company, { nullable: false })
  @JoinColumn({ name: 'companyId' })
  company: Company;
}
