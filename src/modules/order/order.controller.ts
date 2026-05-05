import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CreateOrderDTO } from './dtos/create-order.dto';
import { OrderService } from './order.service';
import { JWTAuthGuard } from '../auth/auth.guard';
import type IRequest from 'src/common/interface/request.type';
import { ChangeOrderStatusDTO } from './dtos/change-order-status.dto';

@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Post()
  @UseGuards(JWTAuthGuard)
  async createOrder(
    @Req() req: IRequest,
    @Body() createOrderDTO: CreateOrderDTO,
  ) {
    console.log(req.user.userId);
    return await this.orderService.createOrder({
      ...createOrderDTO,
      userId: req.user.userId,
    });
  }

  @Post('change-order-status')
  @UseGuards(JWTAuthGuard)
  async changeOrderStatus(
    @Req() req: IRequest,
    @Body() changeOrderStatusDTO: ChangeOrderStatusDTO,
  ) {
    return await this.orderService.changeOrderStatus(
      changeOrderStatusDTO.orderId,
      changeOrderStatusDTO.orderStatus,
      req.user.userId,
    );
  }

  @Get(':id')
  @UseGuards(JWTAuthGuard)
  async getOrder(@Req() req: IRequest, @Param('id') id: number) {
    return await this.orderService.getOrder(id, req.user.userId);
  }
}
