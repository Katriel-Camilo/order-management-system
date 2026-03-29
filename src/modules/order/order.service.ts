import { Order } from './order.entity';
import { Item } from '../item/item.entity';
import { User } from '../user/user.entity';
import { OrderStatus } from './types/order-status.type';
import { DataSource } from 'typeorm';
import { OrderItem } from './order-item.entity';
import { InjectDataSource } from '@nestjs/typeorm';
import {
  BadRequestException,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Company } from '../company/company.entity';

export class OrderService {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  async createOrder(
    items: Array<{ itemId: number; quantity: number }>,
    userId: number,
    companyId: number,
  ) {
    return await this.dataSource.transaction(async (manager) => {
      if (items.length === 0) {
        throw new BadRequestException('An order must have items.');
      }

      const user = await manager.findOne(User, { where: { userId } });

      if (!user) throw new NotFoundException(`User ${userId} not found.`);

      const company = await manager.findOne(Company, { where: { companyId } });

      if (!company)
        throw new NotFoundException(`Company ${companyId} not found.`);

      const order = new Order();
      order.status = OrderStatus.Pendent;
      order.user = user;
      order.company = company;

      let amount = 0;

      const orderItemArray: Array<OrderItem> = [];

      const groupedItems = this.groupItemsById(items);

      Logger.log(groupedItems);

      for (const item of groupedItems) {
        const newItem = await manager.findOne(Item, {
          where: { itemId: item.itemId, company: { companyId: companyId } },
          relations: { company: true },
        });

        if (!newItem)
          throw new NotFoundException(`Item #${item.itemId} not found`);

        const newOrderItem = new OrderItem();
        newOrderItem.item = newItem;
        newOrderItem.unit_price = newItem.price;
        newOrderItem.quantity = item.quantity;
        orderItemArray.push(newOrderItem);

        amount = amount + newOrderItem.unit_price * newOrderItem.quantity;
      }

      order.amount = amount;

      const newOrder = await manager.save(order);

      for (const orderItem of orderItemArray) {
        orderItem.order = newOrder;
        await manager.save(orderItem);
      }

      const result = await manager.findOne(Order, {
        where: { orderId: newOrder.orderId },
        relations: {
          orderItems: { item: true },
          user: true,
        },
      });

      if (!result)
        throw new InternalServerErrorException(
          'Unable to retrieve new order. Rolling back.',
        );

      return {
        orderId: result.orderId,
        amount: result.amount,
        user: { username: result.user.username },
        items: result.orderItems.map((oi) => ({
          itemId: oi.item.itemId,
          quantity: oi.quantity,
          unit_price: oi.unit_price,
        })),
        company: {
          companyId: company.companyId,
          companyName: company.companyName,
        },
      };
    });
  }

  private groupItemsById(
    items: { itemId: number; quantity: number }[],
  ): { itemId: number; quantity: number }[] {
    const arrayMap = new Map<number, number>();
    for (const { itemId, quantity } of items) {
      Logger.log(arrayMap);
      arrayMap.set(itemId, (arrayMap.get(itemId) ?? 0) + quantity);
    }
    return Array.from(arrayMap, ([itemId, quantity]) => {
      return {
        itemId,
        quantity,
      };
    });
  }
}
