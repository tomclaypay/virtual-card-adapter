import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsPhoneNumber,
  IsString,
  IsUrl
} from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class GetCardOrderInfoDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  orderCode: string
}

export class CreateCardOrderDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  paymentMethodCode: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  transcode: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  orderDescription: string

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  amount: number

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  buyerFullname: string

  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  buyerEmail: string

  @ApiProperty()
  @IsPhoneNumber('VN')
  @IsNotEmpty()
  buyerMobile: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  buyerAddress: string

  @ApiProperty()
  @IsUrl()
  @IsNotEmpty()
  returnUrl: string

  @ApiProperty()
  @IsUrl()
  @IsNotEmpty()
  cancelUrl: string

  @ApiProperty()
  @IsUrl()
  @IsNotEmpty()
  notifyUrl: string
}
