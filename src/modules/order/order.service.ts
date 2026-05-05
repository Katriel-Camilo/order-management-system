import { Order } from './order.entity';
import { Item } from '../item/item.entity';
import { User } from '../user/user.entity';
import { OrderStatus } from './types/order-status.type';
import { DataSource } from 'typeorm';
import { OrderItem } from './order-item.entity';
import { InjectDataSource } from '@nestjs/typeorm';
import {
  BadRequestException,
  ForbiddenException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Company } from '../company/company.entity';
import IOrder from './interfaces/order.interface';
import ICreateOrder from './interfaces/create-order.interface';

export class OrderService {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  ORDER_STATUS_TRANSITION_PERMISSIONS: Record<
    OrderStatus,
    Partial<Record<OrderStatus, Array<'STORE' | 'CLIENT'>>>
  > = {
    [OrderStatus.PENDING]: {
      [OrderStatus.PREPARING]: ['STORE'],
      [OrderStatus.CANCELED]: ['CLIENT', 'STORE'],
    },
    [OrderStatus.PREPARING]: {
      [OrderStatus.ON_DELIVERY]: ['STORE'],
      [OrderStatus.CANCELED]: ['STORE'],
    },
    [OrderStatus.ON_DELIVERY]: {
      [OrderStatus.FINISHED]: ['STORE'],
      [OrderStatus.CANCELED]: ['STORE'],
    },
    [OrderStatus.FINISHED]: {},
    [OrderStatus.CANCELED]: {},
    [OrderStatus.EXPIRED]: {},
  };

  async createOrder({
    items,
    userId,
    companyId,
  }: ICreateOrder): Promise<IOrder> {
    return await this.dataSource.transaction(async (manager) => {
      if (items.length === 0) {
        throw new BadRequestException('An order must have items.');
      }

      const company = await manager.findOne(Company, { where: { companyId } });

      if (!company)
        throw new NotFoundException(`Company ${companyId} not found.`);

      const order = new Order();
      order.status = OrderStatus.PENDING;
      order.user = { userId } as User;
      order.company = company;

      let amount = 0;

      const orderItemArray: Array<OrderItem> = [];

      const groupedItems = this.groupItemsById(items);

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
        status: result.status,
        username: result.user.username,
        items: result.orderItems.map((oi) => ({
          itemId: oi.item.itemId,
          quantity: oi.quantity,
          unit_price: oi.unit_price,
        })),
        companyName: company.companyName,
      };
    });
  }

  async getOrder(orderId: number, userId: number): Promise<IOrder> {
    const order = await this.dataSource.manager.findOne(Order, {
      where: {
        orderId,
      },
      relations: { orderItems: { item: true }, company: true, user: true },
      loadEagerRelations: true,
    });

    if (!order) throw new NotFoundException(`Order #${orderId} not found`);

    //Se usuário for staff ou cliente da order, permitir acesso
    const user = await this.dataSource.manager.findOne(User, {
      where: {
        userId,
      },
      relations: { userRolesPerCompany: { company: true } },
      loadEagerRelations: true,
    });

    if (!user) throw new NotFoundException(`User #${userId} not found`);

    if (
      user.userId != order.user.userId &&
      !user.userRolesPerCompany.some(
        (r) => r.company.companyId === order.company.companyId,
      )
    )
      throw new ForbiddenException('Not allowed.');

    return {
      orderId: order.orderId,
      amount: order.amount,
      status: order.status,
      username: order.user.username,
      items: order.orderItems.map((oi) => ({
        itemId: oi.item.itemId,
        quantity: oi.quantity,
        unit_price: oi.unit_price,
      })),
      companyName: order.company.companyName,
    };
  }

  private groupItemsById(
    items: { itemId: number; quantity: number }[],
  ): { itemId: number; quantity: number }[] {
    const arrayMap = new Map<number, number>();
    for (const { itemId, quantity } of items) {
      arrayMap.set(itemId, (arrayMap.get(itemId) ?? 0) + quantity);
    }
    return Array.from(arrayMap, ([itemId, quantity]) => {
      return {
        itemId,
        quantity,
      };
    });
  }

  private getOrderActor(order: Order, user: User): 'CLIENT' | 'STORE' {
    if (order.user.userId === user.userId) return 'CLIENT';

    const isEmployee = user.userRolesPerCompany.some((userRoleCompany) => {
      return userRoleCompany.company.companyId === order.company.companyId;
    });

    if (isEmployee) return 'STORE';

    throw new ForbiddenException(
      `User ${user.userId} does not have access to the order`,
    );
  }

  private isUserAllowedToPerformStatusTransition(
    order: Order,
    user: User,
    currentStatus: OrderStatus,
    newStatus: OrderStatus,
  ) {
    const orderActor = this.getOrderActor(order, user);
    //Se não houver o status, retorna false também
    return (
      this.ORDER_STATUS_TRANSITION_PERMISSIONS[currentStatus][
        newStatus
      ]?.includes(orderActor) ?? false
    );
  }

  async changeOrderStatus(
    orderId: number,
    newStatus: OrderStatus,
    userId: number,
  ) {
    const order = await this.dataSource.manager.findOne(Order, {
      where: { orderId },
      relations: {
        user: true,
        company: true,
      },
    });

    if (!order) throw new NotFoundException(`Order #${orderId} not found.`);

    const currentStatus = order.status;

    const user = await this.dataSource.manager.findOne(User, {
      where: { userId },
      relations: {
        userRolesPerCompany: true,
      },
    });

    if (!user) throw new NotFoundException(`User #${userId} not found.`);

    if (
      !this.isUserAllowedToPerformStatusTransition(
        order,
        user,
        currentStatus,
        newStatus,
      )
    )
      throw new ForbiddenException(
        'You are not allowed to change this order status.',
      );

    order.status = newStatus;

    await this.dataSource.manager.save(order);
  }
}
