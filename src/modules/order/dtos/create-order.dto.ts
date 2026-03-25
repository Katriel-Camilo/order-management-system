import { Type } from 'class-transformer';
import { IsArray, IsInt, ValidateNested } from 'class-validator';

class OrderItemDTO {
  @IsInt()
  itemId: number;

  @IsInt()
  quantity: number;
}

export class CreateOrderDTO {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDTO)
  items: OrderItemDTO[];

  @IsInt()
  userId: number;

  @IsInt()
  companyId: number;
}
