import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Item } from '../item/item.entity';
import { Order } from './order.entity';

@Entity('ORDER_ITEM')
export class OrderItem {
  @PrimaryGeneratedColumn('increment', { name: 'orderItemId' })
  orderItemId: number;

  @ManyToOne(() => Order, { nullable: false })
  @JoinColumn({ name: 'orderId' })
  order: Order;

  @ManyToOne(() => Item, { nullable: false })
  @JoinColumn({ name: 'itemId' })
  item: Item;

  @Column({ name: 'quantity', type: 'integer' })
  quantity: number;

  @Column({ name: 'price', type: 'integer' })
  unit_price: number;
}
