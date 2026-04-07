import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OrderStatus } from '../order/types/order-status.type';
import { User } from '../user/user.entity';

@Entity('ORDER_LOG')
export class OrderLog {
  @PrimaryGeneratedColumn('increment', { name: 'orderLogId' })
  orderLogId: number;

  @Column({ name: 'orderId', type: 'integer' })
  orderId: number;

  @Column({ name: 'oldStatus', type: 'text', nullable: false })
  oldStatus: OrderStatus;

  @Column({ name: 'newStatus', type: 'text', nullable: false })
  newStatus: OrderStatus;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'operatorId' })
  operator: User;

  @CreateDateColumn({ type: 'text' })
  createdAt: Date;
}
