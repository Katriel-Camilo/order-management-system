import { Body, Controller, Post } from '@nestjs/common';
import { CreateOrderDTO } from './dtos/create-order.dto';
import { OrderService } from './order.service';

@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Post()
  async createOrder(@Body() createOrderDTO: CreateOrderDTO) {
    return await this.orderService.createOrder(
      createOrderDTO.items,
      createOrderDTO.userId,
      createOrderDTO.companyId,
    );
  }
}
