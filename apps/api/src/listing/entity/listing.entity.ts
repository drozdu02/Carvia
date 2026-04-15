import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from 'src/user/entity/user.entity';
import { CarDetails } from './car-details.entity';
import { ListingImage } from './listing-image.entity';
import { ListingStatus } from '@carvia/shared';

@Entity()
export class Listing {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column('text')
  description!: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price!: number;

  @Column({ type: 'enum', enum: ListingStatus, default: ListingStatus.ACTIVE })
  status!: ListingStatus;

  @Column()
  location!: string;

  @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn()
  author!: User;

  @OneToOne(() => CarDetails, (carDetails) => carDetails.listing, {
    cascade: true,
    eager: true,
  })
  @JoinColumn()
  carDetails!: CarDetails;

  @OneToMany(() => ListingImage, (listingImage) => listingImage.listing, {
    cascade: true,
    eager: true,
  })
  images!: ListingImage[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @Column()
  phoneNumber!: string;
}