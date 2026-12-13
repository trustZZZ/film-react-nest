import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsEmail,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Min,
  ValidateNested,
} from 'class-validator';

export class TicketDto {
  @IsUUID()
  film!: string;

  @IsUUID()
  session!: string;

  @IsDateString()
  daytime!: string;

  @IsInt()
  @Min(1)
  row!: number;

  @IsInt()
  @Min(1)
  seat!: number;

  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  price!: number;

  @IsOptional()
  @IsUUID()
  id?: string;
}

export class CreateOrderDto {
  @IsEmail()
  email!: string;

  @IsString()
  @Length(5, 32)
  phone!: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => TicketDto)
  tickets!: TicketDto[];
}

export class OrderResponseDto {
  total!: number;
  items!: TicketDto[];
}
