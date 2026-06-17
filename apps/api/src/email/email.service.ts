import { Injectable } from '@nestjs/common';
import { SendEmailDto } from './dto/send-email.dto';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {

    constructor(private readonly configService: ConfigService){}

    private parsePort(value: unknown): number {
        if (typeof value === 'number') {
            return value;
        }

        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : 587;
    }

    private parseBoolean(value: unknown): boolean {
        if (typeof value === 'boolean') {
            return value;
        }

        return String(value).toLowerCase() === 'true';
    }

    emailTransport(){
        const port = this.parsePort(this.configService.get<string>('EMAIL_PORT'));

        // STARTTLS is typically used on 587, implicit TLS on 465.
        const secure =
            this.parseBoolean(this.configService.get<string>('EMAIL_SECURE')) ||
            port === 465;

        const transporter = nodemailer.createTransport({
            host: this.configService.get<string>('EMAIL_HOST'),
            port,
            secure,
            auth: {
                user: this.configService.get<string>('EMAIL_USER'),
                pass: this.configService.get<string>('EMAIL_PASS'),
            },
        })
        return transporter;
    }


    async sendEmail(sendEmailDto: SendEmailDto){
        const emailHost = this.configService.get<string>('EMAIL_HOST');
        const devMode =
            this.parseBoolean(this.configService.get<string>('EMAIL_DEV_MODE')) ||
            !emailHost;

        if (devMode) {
            console.log(
                `[dev email] to: ${sendEmailDto.recipients.join(', ')} | subject: ${sendEmailDto.subject}\n${sendEmailDto.html}`,
            );
            return { messageId: 'dev-mode' };
        }

        const transport = this.emailTransport();

        const options = {
            from: this.configService.get<string>('EMAIL_USER'),
            to: sendEmailDto.recipients.join(', '),
            subject: sendEmailDto.subject,
            html: sendEmailDto.html
        };

        return await transport.sendMail(options);
    }
}
