import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RefreshTokenGuard } from './guards/refresh-token.guard';
// import { CacheModule, CacheInterceptor } from '@nestjs/cache-manager';

@Controller('auth')
// @UseInterceptors(CacheInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() loginDto: LoginDto){
    return this.authService.login(loginDto);
  }

  @Post('reset-password')
  async resetPassword(@Body() {token, password}: {token: string, password: string}){
    return this.authService.resetPassword(token, password);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req){
    return {
      message: 'This is a protected route',
      user: req.user
    }
  }
  @UseGuards(RefreshTokenGuard)
  @Post('refresh-token')
  async refreshToken(
    @Request() req,
    @Body() body: { refreshToken: string }
  ){
    return this.authService.refreshToken(req.user.id, body.refreshToken);
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  async logout(@Request() req){
    await this.authService.logout(req.user.id);
    return {
      message: 'Logged out successfully'
    }
  }






}
