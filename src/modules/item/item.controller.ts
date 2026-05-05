import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { CreateItemDTO } from './dtos/create-item.dto';
import { ItemService } from './item.service';
import { JWTAuthGuard } from '../auth/auth.guard';
import type IRequest from 'src/common/interface/request.type';

@Controller('items')
export class ItemController {
  constructor(private itemService: ItemService) {}

  @Post()
  @UseGuards(JWTAuthGuard)
  async createItem(@Req() req: IRequest, @Body() createItemDTO: CreateItemDTO) {
    return await this.itemService.createItem({
      ...createItemDTO,
      userId: req.user.userId,
    });
  }
}
