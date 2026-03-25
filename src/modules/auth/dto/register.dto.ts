import { Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { UserRole } from 'src/modules/user/types/user-role.type';

export class RegisterDTO {
  @IsString()
  username: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsEnum(UserRole)
  role: UserRole | null;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  companyId: number | null;
}
