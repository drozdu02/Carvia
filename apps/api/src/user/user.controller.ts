import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user.dto';
import { PublicUserDto } from './dto/public-user.dto';
import { RequestTokenDto } from './dto/request-token.dto';
import { OtpType } from 'src/otp/type/otp.type';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getMe(@Request() req): Promise<PublicUserDto> {
    const user = await this.userService.findById(req.user.id);
    return PublicUserDto.fromEntity(user);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('me')
  async updateMe(
    @Request() req,
    @Body() payload: UpdateUserDto,
  ): Promise<PublicUserDto> {
    const user = await this.userService.updateById(req.user.id, payload);
    return PublicUserDto.fromEntity(user);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('me')
  async deleteMe(@Request() req): Promise<{ message: string }> {
    await this.userService.deleteById(req.user.id);
    return { message: 'Account deleted successfully' };
  }

  @Get()
  async findAll(): Promise<PublicUserDto[]> {
    const users = await this.userService.findAll();
    return users.map(PublicUserDto.fromEntity);
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number): Promise<PublicUserDto> {
    const user = await this.userService.findById(id);
    return PublicUserDto.fromEntity(user);
  }

  @Patch(':id')
  async updateById(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateUserDto,
  ): Promise<PublicUserDto> {
    const user = await this.userService.updateById(id, payload);
    return PublicUserDto.fromEntity(user);
  }

  @Delete(':id')
  async deleteById(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.userService.deleteById(id);
  }

  @Post('register')
  async register(@Body() userDto: UserDto) {
    await this.userService.register(userDto);
    return {
      message:
        'User registered successfully. Please check your email to verify your account.',
    };
  }

  @Post('resend-otp')
  async requestToken(@Body() requestTokenDto: RequestTokenDto) {
    const user = await this.userService.findByEmail(requestTokenDto.email);

    if (!user) {
      throw new NotFoundException('User not found with provided email');
    }
    await this.userService.emailVerification(user, OtpType.OTP);
    return {
      message: 'OTP has been sent to your email.',
    };
  }

  @Post('forgot-password')
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    const user = await this.userService.findByEmail(forgotPasswordDto.email);

    if (!user) {
      throw new NotFoundException('User not found with provided email');
    }
    await this.userService.emailVerification(user, OtpType.RESET_LINK);
    return {
      message: 'Password reset link has been sent to your email.',
    };
  }
}
