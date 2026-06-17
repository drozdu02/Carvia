import {
    BadRequestException,
    ConflictException,
    ForbiddenException,
    Injectable,
    NotFoundException,
    UnauthorizedException,
} from '@nestjs/common';

import { User } from 'src/user/entity/user.entity';
import { LoginDto } from './dto/login.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { OtpService } from 'src/otp/otp.service';
import { randomUUID } from 'crypto';
import { VerifyEmailDto } from './dto/verify-email.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly jwtService: JwtService,
        private readonly otpService: OtpService,
    ) {}

    async login(loginDto: LoginDto){
        try{
            const user = await this.userRepository
                .createQueryBuilder('user')
                .addSelect('user.password')
                .where('user.email = :email', { email: loginDto.email })
                .getOne();
            if(!user){
                throw new NotFoundException('User not found with provided email');
            }
            const passwordMatch = await bcrypt.compare(loginDto.password, user.password);
            if(!passwordMatch){
                throw new UnauthorizedException('Invalid password');
            }

            if (user.accountStatus === 'unverified') {
                return {
                    message: 'Account is unverified. Verify your account using /auth/verify-account.',
                    requiresVerification: true,
                    email: user.email,
                };
            }

            return this.issueTokensForUser(user);

        }catch(error){
            if (
                error instanceof UnauthorizedException ||
                error instanceof NotFoundException ||
                error instanceof BadRequestException
            ) {
                throw error;
            }
            throw new BadRequestException('Login failed');
        }
    }


    async verifyAccount(verifyEmailDto: VerifyEmailDto) {
        const user = await this.userRepository.findOne({
            where: { email: verifyEmailDto.email },
        });

        if (!user) {
            throw new NotFoundException('User not found with provided email');
        }

        if (user.accountStatus === 'verified') {
            return {
                message: 'Account is already verified. Please log in.',
                email: user.email,
            };
        }

        await this.verifyToken(user.id, verifyEmailDto.otp);

        return {
            message: 'Account verified successfully. Please log in.',
            email: user.email,
        };
    }

    async resetPassword(token: string, newPassword: string): Promise<string>{
        const userId = await this.otpService.validateResetPassword(token);
        const user = await this.userRepository.findOne({where: {id: userId}});
        if (!user){
            throw new NotFoundException('Invalid or expired reset token');
        }
        user.password = await bcrypt.hash(newPassword, 10);
        await this.userRepository.save(user);
        return 'Password reset successfully';
    }

    async verifyToken(userId: number, token: string){
        await this.otpService.validateOtp(userId, token);
        const user = await this.userRepository.findOne({where: {id: userId}});
        if (!user){
            throw new NotFoundException('User not found');
        }
        user.accountStatus = 'verified';
        await this.userRepository.save(user);
        return {
            message: 'Account verified successfully',
        }
    }

    private async issueTokensForUser(user: User) {
        const payload = {id: user.id, email: user.email};
        const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
        const refreshToken = this.jwtService.sign(
            { ...payload, jti: randomUUID() },
            { expiresIn: '7d' },
        );

        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);

        user.refreshToken = refreshToken;
        user.refreshTokenExpiresAt = expiresAt;
        await this.userRepository.save(user);

        return {
            accessToken,
            refreshToken,
            user: user.id,
            email: user.email,
        };
    }

    async validateOAuthLogin(profile: any) : Promise<any>{
        const user = await this.userRepository.findOne({
            where: { email: profile.email }
        });
        return user || null;
    }

    async refreshToken(userId: number, refreshToken: string): Promise<any>{
        const user = await this.userRepository
            .createQueryBuilder('user')
            .addSelect('user.refreshToken')
            .where('user.id = :id', { id: userId })
            .getOne();

        if (!user){
            throw new NotFoundException('User not found');
        }

        if (!user.refreshToken || user.refreshToken !== refreshToken) {
            throw new UnauthorizedException('Invalid refresh token');
        }

        if (user.refreshTokenExpiresAt && user.refreshTokenExpiresAt < new Date()) {
            throw new UnauthorizedException('Refresh token expired');
        }

        const payload = {id: user.id, email: user.email};
        const newAccessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
        
        const newRefreshToken = this.jwtService.sign(
            { ...payload, jti: randomUUID() },
            { expiresIn: '7d' },
        );
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);
        
        user.refreshToken = newRefreshToken;
        user.refreshTokenExpiresAt = expiresAt;
        await this.userRepository.save(user);

        return {
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        };
    }

    async logout(userId: number): Promise<void> {
        const user = await this.userRepository.findOne({where: {id: userId}});
        if (!user) {
            throw new NotFoundException('User not found');
        }

        await this.userRepository.update(
            { id: userId },
            {
                refreshToken: null as unknown as string,
                refreshTokenExpiresAt: null as unknown as Date,
            },
        );
    }
}
