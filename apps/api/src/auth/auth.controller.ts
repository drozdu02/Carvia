import { Body, Controller, Get, Post, Request, UseGuards, Response } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RefreshTokenGuard } from './guards/refresh-token.guard';
import { VerifyEmailDto } from './dto/verify-email.dto';
import type { CookieOptions, Response as ExpressResponse } from 'express';// import { CacheModule, CacheInterceptor } from '@nestjs/cache-manager';

@Controller('auth')
// @UseInterceptors(CacheInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  private getAccessCookieOptions(): CookieOptions {
    return {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000,
      path: '/',
    };
  }

  private getRefreshCookieOptions(): CookieOptions {
    return {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    };
  }

  @Post('verify-account')
  async verifyAccount(@Body() verifyEmailDto: VerifyEmailDto) {
    return this.authService.verifyAccount(verifyEmailDto);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto, @Response({ passthrough: true }) res: ExpressResponse){
    const result = await this.authService.login(loginDto);

    if ('accessToken' in result && 'refreshToken' in result) {
      res.cookie('access_token', result.accessToken, this.getAccessCookieOptions());
      res.cookie('refresh_token', result.refreshToken, this.getRefreshCookieOptions());

      return {
        user: result.user,
        email: result.email,
      };
    }

    return result;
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
    @Response({ passthrough: true }) res: ExpressResponse,
  ){
    const tokens = await this.authService.refreshToken(req.user.id, req.refreshToken);

    res.cookie('access_token', tokens.accessToken, this.getAccessCookieOptions());
    res.cookie('refresh_token', tokens.refreshToken, this.getRefreshCookieOptions());

    return {
      message: 'Token refreshed successfully',
    };
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  async logout(@Request() req, @Response({ passthrough: true }) res: ExpressResponse){
    await this.authService.logout(req.user.id);

    res.clearCookie('access_token', this.getAccessCookieOptions());
    res.clearCookie('refresh_token', this.getRefreshCookieOptions());

    return {
      message: 'Logged out successfully'
    }
  }






}
