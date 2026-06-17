import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Listing } from './entity/listing.entity';
import { ListingImage } from './entity/listing-image.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FilterListingDto } from './dto/filter-listing.dto';
import { CreateListingDto } from './dto/create-listing.dto';
import { UpdateListingDto } from './dto/update-listing.dto';

@Injectable()
export class ListingService {
    constructor(
        @InjectRepository(Listing)
        private readonly listingRepository: Repository<Listing>,
        @InjectRepository(ListingImage)
        private readonly listingImageRepository: Repository<ListingImage>,
    ){}

    private mapFilesToListingImages(files: Express.Multer.File[], listing?: Listing): ListingImage[] {
        return files.map((file) =>
            this.listingImageRepository.create({
                filename: file.filename,
                url: `/uploads/${file.filename}`,
                ...(listing ? { listing } : {}),
            }),
        );
    }

    async findAll(filters: FilterListingDto): Promise<Listing[]> {
        const SORT_FIELD_MAP = {
            createdAt: 'listing.createdAt',
            price: 'listing.price',
            mileage: 'carDetails.mileage',
            year: 'carDetails.year',
        } as const;

        const sortBy =
            filters.sortBy && filters.sortBy in SORT_FIELD_MAP
                ? SORT_FIELD_MAP[filters.sortBy as keyof typeof SORT_FIELD_MAP]
                : SORT_FIELD_MAP.createdAt;

        const query = this.listingRepository
            .createQueryBuilder('listing')
            .leftJoinAndSelect('listing.carDetails', 'carDetails')
            .leftJoinAndSelect('carDetails.car', 'car')
            .leftJoinAndSelect('listing.author', 'author')
            .leftJoinAndSelect('listing.images', 'images');

        if (filters.search) {
            query.andWhere('listing.title ILIKE :search', {
                search: `%${filters.search}%`,
            });
        }
        if (filters.minPrice !== undefined) {
            query.andWhere('listing.price >= :minPrice', {
                minPrice: filters.minPrice,
            });
        }
        if (filters.maxPrice !== undefined) {
            query.andWhere('listing.price <= :maxPrice', {
                maxPrice: filters.maxPrice,
            });
        }
        if (filters.brand) {
            query.andWhere('LOWER(car.brand) = LOWER(:brand)', {
                brand: filters.brand,
            });
        }
        if (filters.model) {
            query.andWhere('LOWER(car.model) = LOWER(:model)', {
                model: filters.model,
            });
        }
        if (filters.fuelType?.length) {
            query.andWhere('carDetails.fuelType IN (:...fuelTypes)', {
                fuelTypes: filters.fuelType,
            });
        }
        if (filters.bodyType?.length) {
            query.andWhere('carDetails.bodyType IN (:...bodyTypes)', {
                bodyTypes: filters.bodyType,
            });
        }
        if (filters.transmission) {
            query.andWhere('carDetails.transmission = :transmission', {
                transmission: filters.transmission,
            });
        }
        if (filters.maxMileage !== undefined) {
            query.andWhere('carDetails.mileage <= :maxMileage', {
                maxMileage: filters.maxMileage,
            });
        }
        if (filters.minYear !== undefined) {
            query.andWhere('carDetails.year >= :minYear', {
                minYear: filters.minYear,
            });
        }
        if (filters.maxYear !== undefined) {
            query.andWhere('carDetails.year <= :maxYear', {
                maxYear: filters.maxYear,
            });
        }

        return await query
            .orderBy(sortBy, filters.sortOrder ?? 'DESC')
            .skip(((filters.page ?? 1) - 1) * (filters.limit ?? 20))
            .take(filters.limit ?? 20)
            .getMany();
    }

    async findByAuthorId(authorId: number): Promise<Listing[]> {
        return this.listingRepository
            .createQueryBuilder('listing')
            .leftJoinAndSelect('listing.carDetails', 'carDetails')
            .leftJoinAndSelect('carDetails.car', 'car')
            .leftJoinAndSelect('listing.author', 'author')
            .leftJoinAndSelect('listing.images', 'images')
            .where('author.id = :authorId', { authorId })
            .orderBy('listing.createdAt', 'DESC')
            .getMany();
    }

    async findOne(id: number): Promise<Listing> {
        const listing = await this.listingRepository.findOne({
            where: {id},
            relations: ['author', 'carDetails', 'carDetails.car', 'images'],
        });
        if (!listing) {
            throw new NotFoundException('Listing not found');
        }
        return listing;
    }

    async findImages(id: number): Promise<ListingImage[]> {
        const listing = await this.findOne(id);
        return listing.images ?? [];
    }

    async create(
        createListingDto: CreateListingDto,
        authorId: number,
        files: Express.Multer.File[] = [],
    ): Promise<Listing> {
        const { carDetails, ...listingData } = createListingDto;
        const { brand, model, ...carDetailsData } = carDetails;

        const newListing = this.listingRepository.create({
            ...listingData,
            author: { id: authorId },
            carDetails: {
                ...carDetailsData,
                equipment: carDetailsData.equipment ?? [],
                car: { brand, model },
            },
            images: this.mapFilesToListingImages(files),
        });
        return this.listingRepository.save(newListing);
    }

    async addImages(id: number, userId: number, files: Express.Multer.File[]): Promise<Listing> {
        if (!files?.length) {
            throw new BadRequestException('No images provided');
        }

        const listing = await this.findOne(id);
        if (listing.author.id !== userId) {
            throw new ForbiddenException('Listing not found');
        }

        const images = this.mapFilesToListingImages(files, listing);
        await this.listingImageRepository.save(images);
        return this.findOne(id);
    }

    async update(
        id: number,
        updateListingDto: UpdateListingDto,
        userId: number,
    ): Promise<Listing> {
        const listing = await this.findOne(id);
        if (listing.author.id !== userId) {
            throw new ForbiddenException('Listing not found');
        }
        Object.assign(listing, updateListingDto);

        if (updateListingDto.carDetails){
            Object.assign(listing.carDetails, updateListingDto.carDetails);
        }
        return this.listingRepository.save(listing);
    }

    async delete(id: number, userId: number): Promise<void> {
        const listing = await this.findOne(id);
        if (listing.author.id !== userId) {
            throw new ForbiddenException('Listing not found');
        }
        await this.listingRepository.remove(listing);
    }

}
