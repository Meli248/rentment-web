import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true })
  email: string;

  @Prop({ required: true, unique: true })
  username: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true })
  phoneNumber: string;

    @Prop({ required: true })
  preferredLocation: string;

  @Prop({ required: true })
  monthlyBudget: number;

  @Prop({ type: String, enum: ['tenant', 'landlord'], default: 'tenant' })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);