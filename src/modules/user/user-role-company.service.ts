import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('USER_ROLE_COMPANY')
export class UserRoleCompany {
  @PrimaryGeneratedColumn('increment', { name: 'userRoleCompanyId' })
  userRoleCompanyId: number;

}