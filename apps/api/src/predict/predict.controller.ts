import { PredictService } from './predict.service';
import { Post, UseInterceptors, UploadedFile, Controller, BadRequestException, UseGuards} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
@Controller('predict')
export class PredictController {
  constructor(private readonly predictService: PredictService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('image'))
  async predict(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<{
    classId: number;
    confidence: number;
    allProbabilities: number[];
    carType: string;
    probability: string;
  }> {
    if (!file || !file.buffer) {
      throw new BadRequestException(
        'No file uploaded. Use multipart/form-data with key "image" and type File.',
      );
    }

    const tensor = await this.predictService.prepareImage(file.buffer);
    const result = await this.predictService.predict(tensor);
    const labels = ['i30n', 'rs3'];

    return {
      classId: result.classId,
      confidence: result.confidence,
      allProbabilities: result.allProbabilities,
      carType: labels[result.classId] || 'Unknown',
      probability: `${(result.confidence * 100).toFixed(2)}%`,
    };
  }

  
}
