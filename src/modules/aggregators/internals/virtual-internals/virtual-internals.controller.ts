import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  UsePipes,
  ValidationPipe
} from '@nestjs/common'
import { ApiHeader, ApiTags } from '@nestjs/swagger'
import { VirtualInternalsService } from './virtual-internals.service'
import {
  CreatePayoutOrderDto,
  CreateVAVo5Dto,
  CreateVirtualCollectCashOrderDto,
  CreateVirtualPayCashOrderDto,
  CreateVirtualPaymentOrderDto,
  GetVirtualOrderInfoDto,
  GetVirtualPayCashOrderInfoDto,
  TransferVOV5Dto
} from './dto/request.dto'
import { ApiKeyAuthGuard } from '@/modules/common/guards/api-key-auth.guard'

@ApiTags('Internal')
@ApiHeader({ name: 'X-API-KEY' })
@Controller('internals/virtual')
export class VirtualInternalsController {
  constructor(private virtualInternalsService: VirtualInternalsService) {}

  @UsePipes(new ValidationPipe({ transform: true }))
  @UseGuards(ApiKeyAuthGuard)
  @Post('get-order-info')
  async getDepositOrderDetail(
    @Body() getVirtualOrderInfoDto: GetVirtualOrderInfoDto
  ) {
    return this.virtualInternalsService.getVirtualOrderDetail(
      getVirtualOrderInfoDto
    )
  }

  @UsePipes(new ValidationPipe({ transform: true }))
  @UseGuards(ApiKeyAuthGuard)
  @Post('create-collect-cash-order')
  async createCollectCashOrder(
    @Body() createVirtualCollectCashOrderDto: CreateVirtualCollectCashOrderDto
  ) {
    return this.virtualInternalsService.createVirtualCollectCashOrder(
      createVirtualCollectCashOrderDto
    )
  }

  @UsePipes(new ValidationPipe({ transform: true }))
  @UseGuards(ApiKeyAuthGuard)
  @Post('create-pay-cash-order')
  async createPayCashOrder(
    @Body() createVirtualPayCashOrderDto: CreateVirtualPayCashOrderDto
  ) {
    return this.virtualInternalsService.createVirtualPayCashOrder(
      createVirtualPayCashOrderDto
    )
  }

  @UsePipes(new ValidationPipe({ transform: true }))
  @UseGuards(ApiKeyAuthGuard)
  @Post('create-payment-order')
  async createVirtualPaymentOrder(
    @Body() createVirtualPaymentOrderDto: CreateVirtualPaymentOrderDto
  ) {
    return this.virtualInternalsService.createVirtualPaymentOrder(
      createVirtualPaymentOrderDto
    )
  }

  @UsePipes(new ValidationPipe({ transform: true }))
  @UseGuards(ApiKeyAuthGuard)
  @Post('create-payout')
  async createPayout(@Body() createPayoutOrderDto: CreatePayoutOrderDto) {
    return this.virtualInternalsService.createPayout(createPayoutOrderDto)
  }

  @UsePipes(new ValidationPipe({ transform: true }))
  @UseGuards(ApiKeyAuthGuard)
  @Post('get-pay-cash-order-info')
  async getPayCashOrderDetail(
    @Body() getVirtualPayCashOrderInfoDto: GetVirtualPayCashOrderInfoDto
  ) {
    return this.virtualInternalsService.getPayCashOrderDetail(
      getVirtualPayCashOrderInfoDto
    )
  }
  //VOV5
  @UsePipes(new ValidationPipe({ transform: true }))
  @UseGuards(ApiKeyAuthGuard)
  @Post('vov5/create-va')
  async createVAVov5(@Body() createVAVo5Dto: CreateVAVo5Dto) {
    return this.virtualInternalsService.createVAVov5(createVAVo5Dto)
  }

  @UsePipes(new ValidationPipe({ transform: true }))
  @UseGuards(ApiKeyAuthGuard)
  @Post('vov5/transfer')
  async transferVov5(@Body() transferVOV5Dto: TransferVOV5Dto) {
    return this.virtualInternalsService.transferVov5(transferVOV5Dto)
  }



  //

  @UsePipes(new ValidationPipe({ transform: true }))
  @Get('check-health')
  async checkHealth() {
    return this.virtualInternalsService.checkHealth()
  }

}
