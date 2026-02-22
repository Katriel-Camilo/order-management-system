import { Order } from './order.entity';
import { Item } from '../item/item.entity';
import { User } from '../user/user.entity';
import { OrderStatus } from './types/order-status.type';
import { DataSource } from 'typeorm';
import { OrderItem } from './order-item.entity';
import { InjectDataSource } from '@nestjs/typeorm';

export class OrderService {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  async createOrder(
    items: Array<{ itemId: number; quantity: number }>,
    userId: number,
  ) {
    return await this.dataSource.transaction(async (manager) => {
      if (items.length === 0) {
        return null;
      }

      const user = await manager.findOne(User, { where: { userId } });

      if (!user) return null;

      const order = new Order();
      order.status = OrderStatus.Pendent;
      order.user = user;

      let ammount = 0;

      const orderItemArray: Array<OrderItem> = [];

      for (const item of items) {
        const newItem = await manager.findOne(Item, {
          where: { itemId: item.itemId },
        });

        if (!newItem) throw new Error(`Item #${item.itemId} not found`);

        const newOrderItem = new OrderItem();
        newOrderItem.item = newItem;
        newOrderItem.unit_price = newItem.price;
        newOrderItem.quantity = item.quantity;
        orderItemArray.push(newOrderItem);

        ammount = ammount + newOrderItem.unit_price * newOrderItem.quantity;
      }

      order.ammount = ammount;
      order.status = OrderStatus.Pendent;

      const newOrder = await manager.save(order);

      for (const orderItem of orderItemArray) {
        orderItem.order = newOrder;
        await manager.save(orderItem);
      }

      const result = await manager.findOne(Order, {
        where: { orderId: newOrder.orderId },
        relations: {
          orderItens: { item: true },
          user: true,
        },
      });

      if (!result) return null;

      return {
        orderId: result.orderId,
        ammount: result.ammount,
        user: { username: result.user.username },
        items: result.orderItens.map((oi) => ({
          itemId: oi.item.itemId,
          quantity: oi.quantity,
          unit_price: oi.unit_price,
        })),
      };
    });
  }
}
