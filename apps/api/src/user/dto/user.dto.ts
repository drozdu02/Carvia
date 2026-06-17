import { User } from '../entity/user.entity';
import { IsString, IsEmail } from 'class-validator';
export class UserDto {

    @IsString()
    name!: string;

    @IsString()
    @IsEmail()
	email!: string;

    @IsString()
	password!: string;

	static fromEntity(user: User): UserDto {
		return {
			name: user.name,
			email: user.email,
			password: user.password,
		};
	}

	static toPublic(user: User) {
		return {
			name: user.name,
			email: user.email,
			accountStatus: user.accountStatus,
		};
	}
}
