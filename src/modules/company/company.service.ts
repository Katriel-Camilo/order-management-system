import { ConflictException, Injectable } from '@nestjs/common';
import CreateCompanyDTO from './dto/create-company.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Company } from './company.entity';
import { Repository } from 'typeorm';
import { User } from '../user/user.entity';

@Injectable()
export default class CompanyService {
  constructor(
    @InjectRepository(Company) private companyRepository: Repository<Company>,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async createCompany(company: CreateCompanyDTO, token: string) {
    const existingCompany = await this.companyRepository.exists({
      where: { companyName: company.name },
    });

    if (existingCompany)
      throw new ConflictException(
        `A company with this name "${company.name}" is already registered.`,
      );

    const newCompany = new Company();
    newCompany.companyName = company.name;

    return await this.companyRepository.insert(newCompany);
  }
}
