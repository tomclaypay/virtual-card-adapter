import {
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString
} from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class HandleVirtualWebhookDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  event: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  business_id: string

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  created: string

  @ApiProperty()
  @IsObject()
  @IsNotEmpty()
  data: Object
}
