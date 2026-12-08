import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsPositive, IsString, IsUUID } from 'class-validator';

export class RegisterPaymentDto {
  @IsUUID()
  orderId!: string;

  @IsOptional()
  @IsString()
  movieTitle?: string;

  @IsNumber()
  @IsPositive()
  @Type(() => Number)
  amount!: number;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsString()
  paymentMethod?: string;
}

export class ConfirmSessionDto {
  @IsString()
  sessionId!: string;
}
