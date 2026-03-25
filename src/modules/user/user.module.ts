import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UserService } from './user.service';
import { Company } from '../company/company.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Company])],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
