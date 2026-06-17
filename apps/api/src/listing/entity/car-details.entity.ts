import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, } from 'typeorm';
import { Listing } from './listing.entity';
import { Car } from './car.entity';
import { BodyType, CarEquipment, FuelType, Transmission } from '@carvia/shared';

@Entity()
export class CarDetails {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => Car, { cascade: true })
  @JoinColumn()
  car!: Car;

  @Column()
  year!: number;

  @Column()
  mileage!: number;

  @Column({ type: 'enum', enum: FuelType })
  fuelType!: FuelType;

  @Column({ type: 'enum', enum: Transmission })
  transmission!: Transmission;

  @Column({ type: 'enum', enum: BodyType })
  bodyType!: BodyType;

  @Column({ type: 'integer' })
  engineSize!: number;

  @Column()
  power!: number;

  @Column()
  color!: string;

  @Column()
  vin!: string;

  @Column()
  doors!: number;

  @Column('text', { array: true, default: [] })
  equipment!: CarEquipment[];

  @OneToOne(() => Listing, (listing) => listing.carDetails, {
    onDelete: 'CASCADE',
  })
  listing!: Listing;
}