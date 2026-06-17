import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Type } from 'class-transformer';
import {
  BodyType,
  CarEquipment,
  FuelType,
  Transmission,
} from '@carvia/shared';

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

  @IsOptional()
  @IsArray()
  @IsEnum(CarEquipment, { each: true })
  equipment?: CarEquipment[];
}