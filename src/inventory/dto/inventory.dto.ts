import { PartialType } from "@nestjs/mapped-types";
import { IsNotEmpty, IsNumber, IsOptional, IsString, ValidateIf } from "class-validator";


export class CreateInventoryDto {
  @IsString()
  @IsNotEmpty()
  inventoryName: string;

  @IsNumber()
  @IsNotEmpty()
  yearOfManufacture: number;

  @IsOptional()
  @IsString()
  inventoryNumber?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @ValidateIf((o) => o.price !== null)
  @IsOptional()
  @IsNumber()
  price?: number | null;

  @IsNotEmpty()
  pictureUrl: string;
}

export class UpdateInventoryDto {
      @IsString()
  @IsNotEmpty()
  inventoryName: string;

  @IsNumber()
  @IsNotEmpty()
  yearOfManufacture: number;

  @IsOptional()
  @IsString()
  inventoryNumber?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @ValidateIf((o) => o.price !== null)
  @IsOptional()
  @IsNumber()
  price?: number | null;

  @IsNotEmpty()
  pictureUrl: string;

}