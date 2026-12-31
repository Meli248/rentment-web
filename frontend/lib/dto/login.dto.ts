import { IsNotEmpty, Matches } from "class-validator";

const EMAIL_OR_PHONE = /^(\d{10}|[^\s@]+@[^\s@]+\.[^\s@]+)$/;
const IDENTIFIER_MESSAGE = "Enter a valid email or 10 digit phone number.";

export class LoginDto {
  @Matches(EMAIL_OR_PHONE, { message: IDENTIFIER_MESSAGE })
  identifier = "";

  @IsNotEmpty({ message: "Enter your password." })
  password = "";
}