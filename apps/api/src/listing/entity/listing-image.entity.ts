import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Listing } from './listing.entity';

@Entity()
export class ListingImage {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    filename!: string;

    @Column()
    url!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @ManyToOne(() => Listing, (listing) => listing.images, { onDelete: 'CASCADE' })
    listing!: Listing;
}