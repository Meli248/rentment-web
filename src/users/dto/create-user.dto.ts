import { IsEmail, IsNotEmpty, IsString, Matches, MinLength, IsInt,Min } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(3)
  username: string;

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  password: string;

  @Matches(/^\d{10}$/, { message: 'Phone number must be 10 digits' })
  phoneNumber: string;

  @IsString()
  @IsNotEmpty()
  preferredLocation: string;

  @IsInt()
  @Min(1)
  monthlyBudget: number;
}