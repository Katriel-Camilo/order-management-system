import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UserRole } from './types/user-role.type';
import { Company } from '../company/company.entity';
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { UserRoleCompany } from './user-role-company.entity';
import GetUserDTO from './dto/get-user.dto';

export class UserService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    @InjectRepository(Company) private companyRepository: Repository<Company>,
    @InjectRepository(UserRoleCompany)
    private userRoleCompany: Repository<UserRoleCompany>,
  ) {}

  private SALT_OR_ROUNDS = 10;
  private DUMMY_HASH =
    '$2b$10$CwTycUXWue0Thq9StjUM0uJ8f3CjN5E8Z3O4hE0qz6K0J7s8GvC7K';

  async validateUser(username: string, password: string): Promise<User | null> {
    const user = await this.userRepository.findOne({
      where: { username },
    });

    const validUser = await bcrypt.compare(
      password,
      user?.password || this.DUMMY_HASH,
    );

    if (validUser) return user;

    return null;
  }

  async createUser(
    username: string,
    password: string,
    role: UserRole | null,
    companyId: number | null,
  ) {
    if (password.length < 8)
      throw new BadRequestException('Password must have at least 8 characters');

    const existingUser = await this.userRepository.findOne({
      where: { username },
    });

    if (existingUser) throw new ConflictException('Username already exists');

    let company: Company | null = null;

    if (companyId) {
      company = await this.companyRepository.findOne({
        where: { companyId },
      });

      if (!company)
        throw new NotFoundException(`Company ${companyId} not found`);
    }

    if (role && !company)
      throw new BadRequestException(
        `Role ${role} needs to be linked to a company!`,
      );

    const newUser = new User();
    newUser.username = username;
    newUser.password = await bcrypt.hash(password, this.SALT_OR_ROUNDS);

    const createdUser = await this.userRepository.save(newUser);

    if (role && company) {
      const newRoleUserCompany = new UserRoleCompany();
      newRoleUserCompany.company = company;
      newRoleUserCompany.user = createdUser;
      await this.userRoleCompany.save(newRoleUserCompany);
    }

    return createdUser;
  }

  async getUser(userId: number): Promise<GetUserDTO | null> {
    const user = await this.userRepository.findOne({ where: { userId } });

    return { username: user?.username ?? null };
  }
}
