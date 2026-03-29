import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { UserRoleCompany } from './user-role-company.entity';

@Entity('USER')
export class User {
  @PrimaryGeneratedColumn('increment', { name: 'userId' })
  userId: number;

  @Column({ name: 'username', unique: true, type: 'text', nullable: false })
  username: string;

  @Column({ name: 'password', type: 'text', nullable: false })
  password: string;

  @OneToMany(() => UserRoleCompany, (userRoleCompany) => userRoleCompany.user)
  userRolesPerCompany: UserRoleCompany[];
}
