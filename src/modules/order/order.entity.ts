import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../user/user.entity';
import { OrderItem } from './order-item.entity';
import { OrderStatus } from './types/order-status.type';

@Entity('ORDER')
export class Order {
  @PrimaryGeneratedColumn('increment', { name: 'orderId' })
  orderId: number;

  @Column({ name: 'status', type: 'text', nullable: false })
  status: OrderStatus;

  @Column({ name: 'ammount', type: 'integer', nullable: false })
  ammount: number;

  @ManyToOne(() => User, { nullable: false })
  user: User;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.order)
  @JoinColumn({ name: 'userId' })
  orderItens: OrderItem[];
}
