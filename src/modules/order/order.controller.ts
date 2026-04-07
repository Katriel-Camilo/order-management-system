import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { CreateOrderDTO } from './dtos/create-order.dto';
import { OrderService } from './order.service';
import { JWTAuthGuard } from '../auth/auth.guard';
import type IRequest from 'src/common/interface/request.type';

@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Post()
  @UseGuards(JWTAuthGuard)
  async createOrder(
    @Req() req: IRequest,
    @Body() createOrderDTO: CreateOrderDTO,
  ) {
    return await this.orderService.createOrder({
      ...createOrderDTO,
      userId: req.userId,
    });
  }
}
