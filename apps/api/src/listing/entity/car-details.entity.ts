import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { BodyType } from "../enums/body-type.enum";
import { Transmission } from "../enums/transmission.enum";
import { FuelType } from "../enums/fuel-type.enum";
import { Listing } from "./listing.entity";
import { Car } from "./car.entity";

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

    @Column({type: 'enum', enum: FuelType})
    fuelType!: FuelType;

    @Column({type: 'enum', enum: Transmission})
    transmission!: Transmission;

    @Column({type: 'enum', enum: BodyType})
    bodyType!: BodyType;

    @Column({type: 'integer'})
    engineSize!: number;

    @Column()
    power!: number;

    @Column()
    color!: string;

    @Column()
    vin!: string;

    @Column()
    doors!: number;

    @OneToOne(() => Listing, (listing) => listing.carDetails, {
        onDelete: 'CASCADE',
    })
    listing!: Listing;
}