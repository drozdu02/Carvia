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
} from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user.dto';
import { RequestTokenDto } from './dto/request-token.dto';
import { OtpType } from 'src/otp/type/otp.type';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { UseInterceptors } from '@nestjs/common';
// import { CacheModule, CacheInterceptor } from '@nestjs/cache-manager';

@Controller('user')
// @UseInterceptors(CacheInterceptor)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async findAll(): Promise<UserDto[]> {
    const users = await this.userService.findAll();
    return users.map(UserDto.fromEntity);
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number): Promise<UserDto> {
    const user = await this.userService.findById(id);
    return UserDto.fromEntity(user);
  }

  @Patch(':id')
  async updateById(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateUserDto,
  ): Promise<UserDto> {
    const user = await this.userService.updateById(id, payload);
    return UserDto.fromEntity(user);
  }

  @Delete(':id')
  async deleteById(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.userService.deleteById(id);
  }

  @Post('register')
  async register(@Body() userDto: UserDto){
    await this.userService.register(userDto);
    return {
      message: 'User registered successfully. Please check your email to verify your account.',
    }
  }

  @Post('resend-otp')
  async requestToken(@Body() requestTokenDto: RequestTokenDto){
    const user = await this.userService.findByEmail(requestTokenDto.email);

    if (!user){
      throw new NotFoundException('User not found with provided email');
    }
    await this.userService.emailVerification(user, OtpType.OTP);
    return {
      message: 'OTP has been sent to your email.',
    }
  }

  @Post('forgot-password')
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto){
    const user = await this.userService.findByEmail(forgotPasswordDto.email);

    if (!user){
      throw new NotFoundException('User not found with provided email');
    }
    await this.userService.emailVerification(user, OtpType.RESET_LINK);
    return {
      message: 'Password reset link has been sent to your email.',
    }
  }

}
