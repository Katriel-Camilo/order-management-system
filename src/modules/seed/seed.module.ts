import { Module } from '@nestjs/common';
import { User } from '../user/user.entity';
import { Company } from '../company/company.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([User, Company])],
  providers: [SeedService],
})
export class SeedModule {}
