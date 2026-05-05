import { OrderStatus } from '../types/order-status.type';

export default interface IOrder {
  orderId?: number;
  status: OrderStatus;
  amount: number;
  items: {
    itemId: number;
    quantity: number;
    unit_price: number;
  }[];
  companyName: string;
  username: string;
}
