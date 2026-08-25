import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('zips')
export class Zip {
  @PrimaryColumn({ name: 'zip_code', type: 'varchar', length: 5 })
  zipCode!: string;

  @Column()
  city!: string;

  @Column({ length: 2 })
  state!: string;

  @Column({ type: 'double precision' })
  latitude!: number;

  @Column({ type: 'double precision' })
  longitude!: number;
}