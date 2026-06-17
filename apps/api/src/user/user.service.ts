import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';

import { User } from './entity/user.entity';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user.dto';
import * as bcrypt from 'bcrypt';
import { OtpService } from 'src/otp/otp.service';
import { Otp } from 'src/otp/entity/otp.entity';
import { OtpType } from 'src/otp/type/otp.type';
import { EmailService } from 'src/email/email.service';
@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        private readonly otpService: OtpService,
        private readonly emailService: EmailService,

    ) {}

    async findAll(): Promise<User[]> {
        return this.userRepository.find();
    }

    async findByEmail(email: string, includePassword = false): Promise<User | null> {
        if (includePassword) {
            return this.userRepository
                .createQueryBuilder('user')
                .addSelect('user.password')
                .where('user.email = :email', { email })
                .getOne();
        }

        return this.userRepository.findOne({ where: { email } });
    }

    async findById(id: number): Promise<User> {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    async register(userDto: UserDto): Promise<void> {
        const {name, email, password} = userDto;
        const user = await this.userRepository.findOne({
            where: { email },
        });
        if (user) {
            throw new ConflictException('Email already in use');
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = this.userRepository.create({ name, email, password: hashedPassword });

        await this.userRepository.save(newUser);
        return this.emailVerification(newUser, OtpType.OTP);
    }

    async emailVerification(user: User, otpType: OtpType){
        const token = await this.otpService.generateToken(user, otpType);
        
        if (otpType === OtpType.OTP){
            const emailDto = {
                recipients: [user.email],
                subject: 'Email Verification',
                html: `Your OTP code is: <strong>${token}</strong>. It will expire in 5 minutes.`,
            };

            return await this.emailService.sendEmail(emailDto);
        }else if (otpType === OtpType.RESET_LINK){
            const resetLink = `${process.env.RESET_PASSWORD_URL}?token=${token}`;
            const emailDto = {
                recipients: [user.email],
                subject: 'Password Reset',
                html: `Click the following link to reset your password: <a href="${resetLink}">Reset Password</a>. This link will expire in 15 minutes.`,
            };

            return await this.emailService.sendEmail(emailDto);
        }
    }

    async deleteById(id: number): Promise<void> {
        const result = await this.userRepository.delete({ id });
        if (!result.affected) {
            throw new NotFoundException('User not found');
        }
    }

    async updateById(id: number, updateUserDto: UpdateUserDto): Promise<User> {
        const existingUser = await this.userRepository.findOne({ where: { id } });
        if (!existingUser) {
            throw new NotFoundException('User not found');
        }

        const { password, ...rest } = updateUserDto;
        const updatedUser = this.userRepository.merge(existingUser, rest);

        if (password) {
            updatedUser.password = await bcrypt.hash(password, 10);
        }

        try {
            return await this.userRepository.save(updatedUser);
        } catch (error) {
            if (this.isUniqueViolation(error)) {
                throw new ConflictException('Email already in use');
            }
            throw error;
        }
    }

    async updateAccountStatus(
        id: number,
        accountStatus: 'verified' | 'unverified',
    ): Promise<User> {
        const existingUser = await this.userRepository.findOne({ where: { id } });
        if (!existingUser) {
            throw new NotFoundException('User not found');
        }

        existingUser.accountStatus = accountStatus;
        return this.userRepository.save(existingUser);
    }

    private isUniqueViolation(error: unknown): boolean {
        if (!(error instanceof QueryFailedError)) {
            return false;
        }

        const driverError = error.driverError as
            | { code?: string; message?: string }
            | undefined;

        return (
            driverError?.code === '23505' ||
            driverError?.message?.toLowerCase().includes('unique') === true
        );
    }

}
