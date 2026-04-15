import { User } from "src/user/entity/user.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { OtpType } from "../type/otp.type";

@Entity()
export class Otp{
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => User, {nullable: false})
    @JoinColumn()
    user!: User;

    @Column()
    token!: string;

    @Column({type: 'enum', enum: OtpType})
    type!: OtpType;

    @Column()
    expiresAt!: Date;

    @CreateDateColumn()
    createdAt!: Date;
}
