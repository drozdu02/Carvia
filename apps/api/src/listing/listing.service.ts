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
        const SORTABLE_FIELDS = ['createdAt', 'price'] as const;
        const sortBy = SORTABLE_FIELDS.includes(filters.sortBy as any)
        ? filters.sortBy
        : 'createdAt';

        const query = this.listingRepository
        .createQueryBuilder('listing')
        .leftJoinAndSelect('listing.carDetails', 'carDetails')
        .leftJoinAndSelect('listing.author', 'author')
        .leftJoinAndSelect('listing.images', 'images');

        if (filters.category){
            query.andWhere('listing.category = :category', {
                category: filters.category,
            });
        }
        if (filters.minPrice){
            query.andWhere('listing.price >= :minPrice', {
                minPrice: filters.minPrice,
            });
        }

        if (filters.maxPrice){
            query.andWhere('listing.price <= :maxPrice', {
                maxPrice: filters.maxPrice,
            });
        }
        if (filters.brand){
            query.andWhere('listing.brand = :brand', {
                brand: filters.brand,
            });
        }
        if (filters.model){
            query.andWhere('listing.model = :model', {
                model: filters.model,
            });
        }
        if (filters.fuelType){
            query.andWhere('listing.fuelType = :fuelType', {
                fuelType: filters.fuelType,
            });
        }
        if (filters.transmission){
            query.andWhere('listing.transmission = :transmission', {
                transmission: filters.transmission,
            });
        }

        if (filters.maxMileage){
            query.andWhere('listing.mileage <= :maxMileage', {
                maxMileage: filters.maxMileage,
            });
        }

        if (filters.minYear){
            query.andWhere('listing.year >= :minYear', {
                minYear: filters.minYear,
            });
        }

        if (filters.maxYear){
            query.andWhere('listing.year <= :maxYear', {
                maxYear: filters.maxYear,
            });
        }

        return await query
            .orderBy(`listing.${sortBy}`, filters.sortOrder ?? 'DESC')
            .skip(((filters.page ?? 1) - 1) * (filters.limit ?? 20))
            .take(filters.limit ?? 20)
            .getMany();

    }

    async findOne(id: number): Promise<Listing> {
        const listing = await this.listingRepository.findOne({
            where: {id},
            relations: ['author', 'carDetails', 'images'],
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
        const newListing = this.listingRepository.create({
            ...createListingDto,
            author: { id: authorId },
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
