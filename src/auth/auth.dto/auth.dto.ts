import {IsOptional, IsEmail, IsNotEmpty, MinLength, MaxLength} from 'class-validator'

export class SignupDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(12)
  password: string;

  @IsNotEmpty()
  fullName: string; 
}


export class loginDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(12)
  password: string;

}