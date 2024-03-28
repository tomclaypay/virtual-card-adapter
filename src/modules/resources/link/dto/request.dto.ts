import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class createLinkDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  ref: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  callbackUrl: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  paymentMethodId?: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  paymentRequestId?: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  payoutId?: string
}
