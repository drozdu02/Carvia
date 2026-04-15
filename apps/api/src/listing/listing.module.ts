import { Module } from '@nestjs/common';
import { ListingService } from './listing.service';
import { ListingController } from './listing.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';
import { Listing } from './entity/listing.entity';
import { CarDetails } from './entity/car-details.entity';
import { Car } from './entity/car.entity';
import { ListingImage } from './entity/listing-image.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Listing,
      CarDetails,
      Car,
      ListingImage,
    ]),
    CacheModule.register(),
    AuthModule,
  ],
  controllers: [ListingController],
  providers: [ListingService],
})
export class ListingModule {}
