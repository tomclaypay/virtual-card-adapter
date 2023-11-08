import { IsNotEmpty, IsNumber, IsString, IsUrl } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class GetVirtualOrderInfoDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  orderCode: string
}

export class CreateVirtualCollectCashOrderDto {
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
