import { IsAlphanumeric, IsInt, IsNumber } from 'class-validator';

export class CreateItemDTO {
  @IsAlphanumeric()
  name: string;

  @IsNumber()
  price: number;

  @IsInt()
  companyId: number;
}
