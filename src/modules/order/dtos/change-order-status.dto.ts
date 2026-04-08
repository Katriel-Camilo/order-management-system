import { IsInt, IsString } from 'class-validator';
import { OrderStatus } from '../types/order-status.type';

export class ChangeOrderStatusDTO {
  @IsInt()
  orderId: number;

  @IsString()
  orderStatus: OrderStatus;
}
