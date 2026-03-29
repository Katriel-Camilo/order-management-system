import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Company } from '../company/company.entity';
import { User } from '../user/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(Company) private companyRepository: Repository<Company>,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async onApplicationBootstrap() {
    const companyExists = await this.companyRepository.exists({
      where: { companyName: 'Local Company' },
    });

    let user = await this.userRepository.findOne({
      where: { username: 'owner.user' },
    });

    if (!user)
      user = await this.userRepository.save({
        username: 'owner.user',
        password: '123',
      });

    if (!companyExists)
      await this.companyRepository.save({
        companyName: 'Local Company',
        owner: user,
      });

    let staffUser = await this.userRepository.findOne({
      where: { username: 'staff.user' },
    });

    if (!staffUser)
      staffUser = await this.userRepository.save({
        username: 'staff.user',
        password: '123',
      });

    Logger.log('Seed executado');
  }
}
