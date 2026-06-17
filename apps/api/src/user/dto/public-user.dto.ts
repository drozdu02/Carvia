import { User } from '../entity/user.entity';

export class PublicUserDto {
  name!: string;
  email!: string;
  accountStatus!: 'verified' | 'unverified';

  static fromEntity(user: User): PublicUserDto {
    return {
      name: user.name,
      email: user.email,
      accountStatus: user.accountStatus,
    };
  }
}
