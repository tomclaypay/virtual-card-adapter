import { IsNotEmpty, IsNumber, IsString, IsUrl } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class GetVirtualOrderInfoDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  virtualBaseUrl: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  virtualApiKey: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  virtualPartnerCode: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  virtualPublicKey: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  orderCode: string
}

export class CreateVirtualCollectCashOrderDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  virtualBaseUrl: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  virtualApiKey: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  virtualPartnerCode: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  virtualPublicKey: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  virtualAccountName: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  virtualBankCode: string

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
  @IsUrl()
  @IsNotEmpty()
  notifyUrl: string
}
