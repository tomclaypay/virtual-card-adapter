import {
  IsInt,
  isNotEmpty,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl
} from 'class-validator'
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

  @ApiProperty()
  @IsString()
  @IsOptional()
  extraInfo?: string
}

export class CreateVirtualPayCashOrderDto {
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
  transCode: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  bankCode: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  bankAccountNo: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  bankAccountName: string

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  amount: number

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  bankTransferContent: string

  @ApiProperty()
  @IsUrl()
  @IsNotEmpty()
  notifyUrl: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  extraInfo?: string
}

export class CreateVirtualPaymentOrderDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  currency: string

  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  amount: number

  @ApiProperty()
  @IsString()
  @IsOptional()
  xenditKey?: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  customerId?: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  referenceId: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  callbackUrl: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  channelCode: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  virtualAccountName: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  extraInfo?: string
}

export class CreatePayoutOrderDto {
  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  amount: number

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  customerId: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  referenceId: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  callbackUrl: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  channelCode: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  bankAccountName: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  bankAccountNo: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  extraInfo?: string
}

export class CreateVAVo5Dto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  requestId: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  nameOfBeneficiary: string

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  amount: number

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  callbackUrl: string
}

export class TransferVOV5Dto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  requestId: string

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  numberOfBeneficiary: string

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  nameOfBeneficiary: string

  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  amount: number

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  bankId: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  callbackUrl: string

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string
}

export class GetVirtualPayCashOrderInfoDto {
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
