import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('USER')
export class User {
  @PrimaryGeneratedColumn('increment', { name: 'userId' })
  userId: number;

  @Column({ name: 'username', unique: true, type: 'text', nullable: false })
  username: string;

  @Column({ name: 'role', type: 'text', nullable: false })
  role: string;
}
