import { IsIn, IsNotEmpty, Matches, MinLength } from "class-validator";
import { Match } from "./match.decorator";

const EMAIL_OR_PHONE = /^(\d{10}|[^\s@]+@[^\s@]+\.[^\s@]+)$/;
const IDENTIFIER_MESSAGE = "Enter a valid email or 10 digit phone number.";

export class RegisterDto {
  @IsNotEmpty({ message: "Enter your full name." })
  name = "";

  @Matches(EMAIL_OR_PHONE, { message: IDENTIFIER_MESSAGE })
  identifier = "";

  @Matches(/^(?=.*[A-Za-z])(?=.*\d)/, { message: "Use at least one letter and one number." })
  @MinLength(8, { message: "Use at least 8 characters." })
  password = "";

  @Match("password", { message: "Passwords don't match." })
  confirmPassword = "";

  @IsIn(["tenant", "landlord"])
  role = "tenant";
}
