import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Company } from './company.entity';
import { Repository } from 'typeorm';
import { User } from '../user/user.entity';
import ICreateCompany from './interface/create-company.interface';

@Injectable()
export default class CompanyService {
  constructor(
    @InjectRepository(Company) private companyRepository: Repository<Company>,
  ) {}

  async createCompany(company: ICreateCompany) {
    const existingCompany = await this.companyRepository.exists({
      where: { companyName: company.name },
    });

    if (existingCompany)
      throw new ConflictException(
        `A company with this name "${company.name}" is already registered.`,
      );

    const newCompany = new Company();
    newCompany.companyName = company.name;
    newCompany.owner = { userId: company.userId } as User;

    return await this.companyRepository.save(newCompany);
  }
}
