import { IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { FuelType } from "../enums/fuel-type.enum";
import { Transmission } from "../enums/transmission.enum";
import { BodyType } from "../enums/body-type.enum";
import { Type } from "class-transformer";

export class CreateCarDetailsDto {
    @IsString()
    @IsNotEmpty()
    brand!: string;

    @IsString()
    @IsNotEmpty()
    model!: string;

    @IsNumber()
    @Type(() => Number)
    @IsNotEmpty()
    year!: number;

    @IsNumber()
    @Type(() => Number)
    @IsNotEmpty()
    mileage!: number;

    @IsEnum(FuelType)
    fuelType!: FuelType;

    @IsEnum(Transmission)
    transmission!: Transmission;

    @IsEnum(BodyType)
    bodyType!: BodyType;

    @IsNumber()
    @Type(() => Number)
    @IsNotEmpty()
    engineSize!: number;

    @IsNumber()
    @Type(() => Number)
    @IsNotEmpty()
    power!: number;

    @IsString()
    @IsNotEmpty()
    color!: string;

    @IsString()
    @IsNotEmpty()
    vin!: string;

    @IsNumber()
    @Type(() => Number)
    @IsNotEmpty()
    doors!: number;
}