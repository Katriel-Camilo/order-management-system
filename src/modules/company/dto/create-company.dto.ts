import { IsNumber, IsString } from 'class-validator';

export default class CreateCompanyDTO {
  @IsString()
  name: string;
}
