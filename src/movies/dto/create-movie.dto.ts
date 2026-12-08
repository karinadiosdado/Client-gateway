import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateMovieDto {
  @IsString()
  public title!: string;

  @IsOptional()
  @IsString()
  public synopsis?: string;

  @IsOptional()
  @IsString()
  public genre?: string;

  @IsOptional()
  @IsString()
  public director?: string;

  @IsOptional()
  @IsInt()
  @Min(1900)
  @Max(2100)
  @Type(() => Number)
  public releaseYear?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  public duration?: number;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(5)
  @Type(() => Number)
  public rating?: number;

  @IsOptional()
  @IsString()
  public posterUrl?: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Type(() => Number)
  public rentalPrice!: number;

  @IsOptional()
  @IsBoolean()
  public available?: boolean;
}
