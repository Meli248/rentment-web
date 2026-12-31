import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import bcrypt from 'bcryptjs';
import { CreateUserDto } from './dto/create-user.dto.js';
import { LoginUserDto } from './dto/login-user.dto.js';
import { User } from './schemas/user.schema.js';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {}

  async register(dto: CreateUserDto) {
    const email = dto.email.toLowerCase();
    const existing = await this.userModel.findOne({
      $or: [{ email }, { phoneNumber: dto.phoneNumber }],
    });
    if (existing) {
      throw new ConflictException('Email or phone number is already registered');
    }

    const hashed = await bcrypt.hash(dto.password, 10);
    const user = await this.userModel.create({ ...dto, email, password: hashed });

    const { password, ...result } = user.toObject();
    return result;
  }

  async login(dto: LoginUserDto) {
    const id = dto.identifier.trim();
    const user = await this.userModel.findOne({
      $or: [{ email: id.toLowerCase() }, { phoneNumber: id }],
    });
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Wrong email, phone number or password');
    }

    const { password, ...result } = user.toObject();
    return result;
  }
}
