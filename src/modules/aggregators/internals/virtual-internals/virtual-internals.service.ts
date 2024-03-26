import {
  HttpException,
  HttpStatus,
  Injectable,
  OnModuleInit
} from '@nestjs/common'
import {
  CreateVirtualCollectCashOrderDto,
  CreateVirtualPayCashOrderDto,
  CreateVirtualPaymentOrderDto,
  GetVirtualOrderInfoDto,
  GetVirtualPayCashOrderInfoDto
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
        createVirtualCollectCashOrderDto.notifyUrl,
        createVirtualCollectCashOrderDto.extraInfo
      )

    if (!createdVirtualOrderData.isSucceed) {
      throw new HttpException(
        createdVirtualOrderData.msg,
        HttpStatus.BAD_REQUEST
      )
    }

    return createdVirtualOrderData.data
  }

  async createVirtualPayCashOrder(
    createVirtualPayCashOrderDto: CreateVirtualPayCashOrderDto
  ) {
    const createdVirtualOrderData =
      await this.virtualAdaptersService.createPayCashOrder(
        createVirtualPayCashOrderDto.virtualBaseUrl,
        createVirtualPayCashOrderDto.virtualApiKey,
        createVirtualPayCashOrderDto.virtualPartnerCode,
        createVirtualPayCashOrderDto.virtualPublicKey,
        createVirtualPayCashOrderDto.transCode,
        createVirtualPayCashOrderDto.bankCode,
        createVirtualPayCashOrderDto.bankAccountNo,
        createVirtualPayCashOrderDto.bankAccountName,
        createVirtualPayCashOrderDto.amount,
        createVirtualPayCashOrderDto.bankTransferContent,
        createVirtualPayCashOrderDto.notifyUrl,
        createVirtualPayCashOrderDto.extraInfo
      )

    if (!createdVirtualOrderData.isSucceed) {
      throw new HttpException(
        createdVirtualOrderData.msg,
        HttpStatus.BAD_REQUEST
      )
    }

    return createdVirtualOrderData.data
  }

  async createVirtualPaymentOrder(
    createVirtualPaymentOrderDto: CreateVirtualPaymentOrderDto
  ) {
    const createdVirtualOrderData =
      await this.virtualAdaptersService.createVirtualPaymentOrder(
        createVirtualPaymentOrderDto.amount,
        createVirtualPaymentOrderDto.currency,
        createVirtualPaymentOrderDto.customerId,
        createVirtualPaymentOrderDto.referenceId,
        createVirtualPaymentOrderDto.extraInfo,
        createVirtualPaymentOrderDto.channelCode,
        createVirtualPaymentOrderDto.virtualAccountName
      )

    if (!createdVirtualOrderData.isSucceed) {
      throw new HttpException(
        createdVirtualOrderData.msg,
        HttpStatus.BAD_REQUEST
      )
    }

    return createdVirtualOrderData.data
  }

  async getPayCashOrderDetail(
    getVirtualPayCashOrderInfoDto: GetVirtualPayCashOrderInfoDto
  ) {
    const orderInfoData = await this.virtualAdaptersService.getPayCashOrderInfo(
      getVirtualPayCashOrderInfoDto.virtualBaseUrl,
      getVirtualPayCashOrderInfoDto.virtualApiKey,
      getVirtualPayCashOrderInfoDto.virtualPartnerCode,
      getVirtualPayCashOrderInfoDto.virtualPublicKey,
      getVirtualPayCashOrderInfoDto.orderCode
    )

    return orderInfoData
  }
}
