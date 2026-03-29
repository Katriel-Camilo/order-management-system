import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Item } from './item.entity';
import { ItemController } from './item.controller';
import { User } from '../user/user.entity';
import { Company } from '../company/company.entity';
import { ItemService } from './item.service';

@Module({
  imports: [TypeOrmModule.forFeature([Item, User, Company])],
  providers: [ItemService],
  controllers: [ItemController],
})
export class ItemModule {}
