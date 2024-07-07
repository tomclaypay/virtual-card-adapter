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
  @IsString()
  @IsNotEmpty()
  created: string

  @ApiProperty()
  @IsObject()
  @IsNotEmpty()
  data: Object
}

export class HandleCreateVAVov5WebhookDto {
  @ApiProperty()
  @IsNumber()
  id: number

  @ApiProperty()
  @IsNumber()
  amount: number

  @ApiProperty()
  @IsString()
  tranDate: string

  @ApiProperty()
  @IsString()
  tranId: string

  @ApiProperty()
  @IsString()
  bankId: string

  @ApiProperty()
  @IsString()
  accountNumber: string

  @ApiProperty()
  @IsString()
  accountName: string

  @ApiProperty()
  @IsString()
  description: string

  @ApiProperty()
  @IsString()
  vaRequestId: string
}

export class HandleTransferVov5WebhookDto {
  @ApiProperty()
  @IsNumber()
  id: number

  @ApiProperty()
  @IsString()
  requestId: string

  @ApiProperty()
  @IsString()
  ftType: string

  @ApiProperty()
  @IsString()
  numberOfBeneficiary: string

  @ApiProperty()
  @IsString()
  nameOfBeneficiary: string

  @ApiProperty()
  @IsNumber()
  amount: number

  @ApiProperty()
  @IsString()
  description: string

  @ApiProperty()
  @IsString()
  bankId: string

  @ApiProperty()
  @IsString()
  refNum: string

  @ApiProperty()
  @IsNumber()
  status: number
}
