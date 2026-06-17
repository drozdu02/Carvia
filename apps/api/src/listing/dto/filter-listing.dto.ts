import { Transform, Type } from 'class-transformer';
import { IsArray, IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { BodyType, FuelType, Transmission } from '@carvia/shared';

const toArray = <T>(value: T | T[] | undefined): T[] | undefined => {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  return Array.isArray(value) ? value : [value];
};

export class FilterListingDto {
  @IsString()
  @IsOptional()
  search?: string;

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

  @IsArray()
  @IsEnum(FuelType, { each: true })
  @IsOptional()
  @Transform(({ value }) => toArray(value))
  fuelType?: FuelType[];

  @IsArray()
  @IsEnum(BodyType, { each: true })
  @IsOptional()
  @Transform(({ value }) => toArray(value))
  bodyType?: BodyType[];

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
