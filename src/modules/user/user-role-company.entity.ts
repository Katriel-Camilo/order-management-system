import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Company } from '../company/company.entity';
import { UserRole } from './types/user-role.type';

@Index('IDX_USER_COMPANY', ['user', 'company'], { unique: true })
@Entity('USER_ROLE_COMPANY')
export class UserRoleCompany {
  @PrimaryGeneratedColumn('increment', { name: 'userRoleCompanyId' })
  userRoleCompanyId: number;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Company, { nullable: false })
  @JoinColumn({ name: 'companyId' })
  company: Company;

  @Column({ name: 'userRole', nullable: false })
  role: UserRole;
}
