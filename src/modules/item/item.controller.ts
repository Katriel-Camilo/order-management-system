import { Body, Controller, Post } from '@nestjs/common';
import { CreateItemDTO } from './dtos/create-item.dto';
import { ItemService } from './item.service';

@Controller('items')
export class ItemController {
  constructor(private itemService: ItemService) {}

  @Post()
  async createItem(@Body() createItemDTO: CreateItemDTO) {
    return await this.itemService.createItem(createItemDTO);
  }
}
