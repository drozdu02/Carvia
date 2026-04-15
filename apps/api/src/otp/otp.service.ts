import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Otp } from './entity/otp.entity';
import { MoreThan, Repository } from 'typeorm';
import * as crypto from 'crypto';
import * as bcrypt from 'bcrypt';
import { OtpType } from './type/otp.type';
import { User } from 'src/user/entity/user.entity';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class OtpService {
    constructor(
        @InjectRepository(Otp)
        private otpRepository: Repository<Otp>,
        private jwtService: JwtService,
    ) {}

    async generateToken(user: User, type: OtpType): Promise<string> {
        if (type === OtpType.OTP) {
            await this.otpRepository.delete({ user: { id: user.id }, type });

            const otp = crypto.randomInt(100000, 999999).toString();
            const hashedOtp = await bcrypt.hash(otp, 10);
            const now = new Date();
            const expiresAt = new Date(now.getTime() + 5 * 60 * 1000);

            const otpEntity = this.otpRepository.create({
                user,
                token: hashedOtp,
                type,
                expiresAt,
            });

            await this.otpRepository.save(otpEntity);
            return otp;
        }

        if (type === OtpType.RESET_LINK) {
            const resetToken = this.jwtService.sign(
                {
                    id: user.id,
                    email: user.email,
                },
                {
                    secret: process.env.JWT_RESET_SECRET,
                    expiresIn: '15m',
                },
            );

            return resetToken;
        }

        throw new BadRequestException('Unsupported token type');
    }

    async verifyOtp(user: User, otp: string, type: OtpType): Promise<boolean> {
        const otpEntity = await this.otpRepository.findOne({
            where: {
                user: { id: user.id },
                type,
            },
            order: {
                createdAt: 'DESC',
            },
            relations: {
                user: true,
            },
        });

        if (!otpEntity || otpEntity.expiresAt.getTime() < Date.now()) {
            return false;
        }

        const isOtpValid = await bcrypt.compare(otp, otpEntity.token);
        if (!isOtpValid) {
            return false;
        }

        await this.otpRepository.delete({ id: otpEntity.id });
        return true;
    }

    async validateOtp(userId: number, token: string): Promise<boolean> {
        const validToken = await this.otpRepository.findOne({
            where: {
                user: {id: userId},
                type: OtpType.OTP,
                expiresAt: MoreThan(new Date()),
            },
        });
        if (!validToken) {
            throw new BadRequestException('OTP is invalid or has expired');
        }

        const isMatch = await bcrypt.compare(token, validToken.token);
        if (!isMatch) {
            throw new BadRequestException('OTP is invalid or has expired');
        }

        await this.otpRepository.delete({ id: validToken.id });

        return true;
    }

    async validateResetPassword(token: string): Promise<number> {
        try {
            const decoded = this.jwtService.verify<{ id: number }>(token, {
                secret: process.env.JWT_RESET_SECRET,
            });
            return decoded.id;

        } catch (error: unknown) {
            if (error instanceof Error && error.name === 'TokenExpiredError') {
                throw new BadRequestException('Reset token has expired');
            }
            throw new BadRequestException('Invalid reset token');
        }
    }
}
