import { IsNotEmpty, IsNumber, IsString, ValidateNested } from "class-validator";
import { plainToInstance, Transform, Type } from "class-transformer";
import { CreateCarDetailsDto } from "./create-car-details.dto";
export class CreateListingDto {

    @IsString()
    @IsNotEmpty()
    title!: string;

    @IsString()
    @IsNotEmpty()
    description!: string

    @IsNumber()
    @Type(() => Number)
    @IsNotEmpty()
    price!: number;

    @IsString()
    @IsNotEmpty()
    location!: string;
    
    @IsString()
    @IsNotEmpty()
    category!: string;

    @IsString()
    @IsNotEmpty()
    phoneNumber!: string;

    @ValidateNested()
    @Transform(({ value }) => {
        if (typeof value === 'string') {
            try {
                const parsed = JSON.parse(value);
                return plainToInstance(CreateCarDetailsDto, parsed);
            } catch {
                return value;
            }
        }
        if (value && typeof value === 'object') {
            return plainToInstance(CreateCarDetailsDto, value);
        }
        return value;
    })
    @Type(() => CreateCarDetailsDto)
    carDetails!: CreateCarDetailsDto;
}