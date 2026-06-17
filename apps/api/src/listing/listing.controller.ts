import { BadRequestException, Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Request, UploadedFiles, UseGuards } from '@nestjs/common';
import { ListingService } from './listing.service';
import { CreateListingDto } from './dto/create-listing.dto';
import { FilterListingDto } from './dto/filter-listing.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { UpdateListingDto } from './dto/update-listing.dto';
import { UseInterceptors } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { multerConfig } from './config/multer.config';
// import { CacheModule, CacheInterceptor } from '@nestjs/cache-manager';

@Controller('listing')
// @UseInterceptors(CacheInterceptor)
export class ListingController {
  constructor(private readonly listingService: ListingService) {}

  private normalizeMultipartCreateDto(payload: any): CreateListingDto {
    const normalized = { ...payload };

    if (typeof normalized.carDetails === 'string') {
      try {
        normalized.carDetails = JSON.parse(normalized.carDetails);
      } catch {
        throw new BadRequestException('Invalid carDetails JSON');
      }
    }

    const rootNumberFields = ['price'];
    for (const field of rootNumberFields) {
      if (typeof normalized[field] === 'string') {
        normalized[field] = Number(normalized[field]);
      }
    }

    const carNumberFields = ['year', 'mileage', 'engineSize', 'power', 'doors'];
    if (normalized.carDetails && typeof normalized.carDetails === 'object') {
      for (const field of carNumberFields) {
        if (typeof normalized.carDetails[field] === 'string') {
          normalized.carDetails[field] = Number(normalized.carDetails[field]);
        }
      }

      const equipment = normalized.carDetails.equipment;
      if (equipment !== undefined && !Array.isArray(equipment)) {
        if (typeof equipment === 'string') {
          try {
            normalized.carDetails.equipment = JSON.parse(equipment);
          } catch {
            normalized.carDetails.equipment = [equipment];
          }
        } else {
          normalized.carDetails.equipment = [equipment];
        }
      }
    }

    return normalized as CreateListingDto;
  }

  @Get()
  findAll(@Query() filters: FilterListingDto){
    return this.listingService.findAll(filters);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  findMine(@Request() req) {
    return this.listingService.findByAuthorId(req.user.id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number){
    return this.listingService.findOne(id);
  }

  @Get(':id/images')
  findImages(@Param('id', ParseIntPipe) id: number) {
    return this.listingService.findImages(id);
  }

  @Post('create')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FilesInterceptor('images', 10, multerConfig))
  create(
    @Body() createListingDto: CreateListingDto,
    @UploadedFiles() files: Express.Multer.File[] = [],
    @Request() req,
  ) {
    const normalizedDto = this.normalizeMultipartCreateDto(createListingDto);
    return this.listingService.create(normalizedDto, req.user.id, files);
  }

  @Patch(':id/images')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FilesInterceptor('images', 10, multerConfig))
  addImages(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() files: Express.Multer.File[] = [],
    @Request() req,
  ) {
    return this.listingService.addImages(id, req.user.id, files);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateListingDto: UpdateListingDto,
    @Request() req,
  ){
    return this.listingService.update(id, updateListingDto, req.user.id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  delete(@Param('id', ParseIntPipe) id: number, @Request() req){
    return this.listingService.delete(id, req.user.id);
  }


}
