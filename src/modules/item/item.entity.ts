import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('ITEM')
export class Item {
  @PrimaryGeneratedColumn('increment', { name: 'itemId' })
  itemId: number;

  @Column({ name: 'name', unique: true, type: 'varchar', nullable: false })
  username: string;

  @Column({ name: 'price', type: 'integer', nullable: false, default: 0 })
  price: number;
}
