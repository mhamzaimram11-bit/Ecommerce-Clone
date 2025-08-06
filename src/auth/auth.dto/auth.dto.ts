import {IsOptional, IsEmail, IsNotEmpty, MinLength, MaxLength} from 'class-validator'

export class SignupDto {
  @IsEmail()
  @IsNotEmpty()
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
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(12)
  password: string;

 

}

export class AdminUser{
  @IsEmail()
  @IsNotEmpty()
  email: string;


  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(12)
  password: string


}

