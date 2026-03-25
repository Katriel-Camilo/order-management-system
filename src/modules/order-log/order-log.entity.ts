import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OrderStatus } from '../order/types/order-status.type';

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

  @CreateDateColumn({ type: 'text' })
  createdAt: Date;
}
