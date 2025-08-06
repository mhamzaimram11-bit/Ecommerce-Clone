import {
  IsOptional,
  IsNotEmpty,
  MinLength,
  MaxLength,
  IsPhoneNumber,

} from 'class-validator';

export class UpdateUserDto {
  @MinLength(1)
  @MaxLength(12)
  @IsNotEmpty()
  fullName: string;

  @IsOptional()
  @IsPhoneNumber()
  phone: string;
}
