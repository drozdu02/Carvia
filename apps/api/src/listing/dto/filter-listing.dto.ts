import { Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { FuelType } from '../enums/fuel-type.enum';
import { Transmission } from '../enums/transmission.enum';

export class FilterListingDto {
  @IsString()
  @IsOptional()
  category?: string;

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  minPrice?: number;

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  maxPrice?: number;

  @IsString()
  @IsOptional()
  brand?: string;

  @IsString()
  @IsOptional()
  model?: string;
  
  @IsEnum(FuelType)
  @IsOptional()
  fuelType?: FuelType;

  @IsEnum(Transmission)
  @IsOptional()
  transmission?: Transmission;

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  maxMileage?: number;

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  minYear?: number;

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  maxYear?: number;

  @IsString()
  @IsOptional()
  sortBy?: string;

  @IsEnum(['ASC', 'DESC'])
  @IsOptional()
  sortOrder?: 'ASC' | 'DESC';

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  page?: number;

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  limit?: number;
}
