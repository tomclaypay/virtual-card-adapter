import {
  HttpException,
  HttpStatus,
  Injectable,
  OnModuleInit
} from '@nestjs/common'
import {
  CreateVirtualCollectCashOrderDto,
  GetVirtualOrderInfoDto
} from './dto/request.dto'
import { VirtualAdaptersService } from '@/modules/adapters/virtual-adapters/virtual-adapters.service'

@Injectable()
export class VirtualInternalsService implements OnModuleInit {
  constructor(
    private readonly virtualAdaptersService: VirtualAdaptersService
  ) {}

  async onModuleInit() {
    console.log('VirtualInternalsService')
  }

  async getVirtualOrderDetail(getVirtualOrderInfoDto: GetVirtualOrderInfoDto) {
    console.log(getVirtualOrderInfoDto)
    const orderInfoData =
      await this.virtualAdaptersService.getCollectCashOrderInfo(
        getVirtualOrderInfoDto.virtualBaseUrl,
        getVirtualOrderInfoDto.virtualApiKey,
        getVirtualOrderInfoDto.virtualPartnerCode,
        getVirtualOrderInfoDto.virtualPublicKey,
        getVirtualOrderInfoDto.orderCode
      )

    return orderInfoData
  }

  async createVirtualCollectCashOrder(
    createVirtualCollectCashOrderDto: CreateVirtualCollectCashOrderDto
  ) {
    const createdVirtualOrderData =
      await this.virtualAdaptersService.createCollectCashOrder(
        createVirtualCollectCashOrderDto.virtualBaseUrl,
        createVirtualCollectCashOrderDto.virtualApiKey,
        createVirtualCollectCashOrderDto.virtualPartnerCode,
        createVirtualCollectCashOrderDto.virtualPublicKey,
        createVirtualCollectCashOrderDto.virtualAccountName,
        createVirtualCollectCashOrderDto.virtualBankCode,
        createVirtualCollectCashOrderDto.transcode,
        createVirtualCollectCashOrderDto.orderDescription,
        createVirtualCollectCashOrderDto.amount,
        createVirtualCollectCashOrderDto.notifyUrl
      )

    if (!createdVirtualOrderData.isSucceed) {
      throw new HttpException(
        createdVirtualOrderData.msg,
        HttpStatus.BAD_REQUEST
      )
    }

    return createdVirtualOrderData.data
  }
}
