import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  UsePipes,
  ValidationPipe
} from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import { VirtualInternalsService } from './virtual-internals.service'
import {
  CreateVirtualCollectCashOrderDto,
  GetVirtualOrderInfoDto
} from './dto/request.dto'
import { AuthApiError } from '@/modules/common/decorators/api-error-respone.decorator'
import { ApiKeyAuthGuard } from '@/modules/resources/auth/auth-header-api-key.guard'

@ApiTags('Internal')
@Controller('internals/virtual')
export class VirtualInternalsController {
  constructor(private virtualInternalsService: VirtualInternalsService) {}

  @UsePipes(new ValidationPipe({ transform: true }))
  @UseGuards(ApiKeyAuthGuard)
  @Get('get-order-info')
  @AuthApiError()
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
  @AuthApiError()
  async createCardOrder(
    @Body() createVirtualCollectCashOrderDto: CreateVirtualCollectCashOrderDto
  ) {
    return this.virtualInternalsService.createVirtualCollectCashOrder(
      createVirtualCollectCashOrderDto
    )
  }
}
