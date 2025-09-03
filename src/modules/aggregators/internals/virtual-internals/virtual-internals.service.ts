import {
  HttpException,
  HttpStatus,
  Injectable,
  OnModuleInit
} from '@nestjs/common'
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
import { VirtualAdaptersService } from '@/modules/adapters/virtual-adapters/virtual-adapters.service'
import { LinkService } from '@/modules/resources/link/link.service'
import { Vov5AdaptersService } from '@/modules/adapters/vov5-adapters/vov5-adapters.service'

@Injectable()
export class VirtualInternalsService implements OnModuleInit {
  constructor(
    private readonly virtualAdaptersService: VirtualAdaptersService,
    private readonly linkService: LinkService,
    private readonly vov5AdaptersService: Vov5AdaptersService
  ) {}

  async onModuleInit() {
    console.log('VirtualInternalsService')
  }

  async checkHealth() {
    return { status: 'ok' }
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
  //Xendit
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
        createVirtualPaymentOrderDto.virtualAccountName,
        createVirtualPaymentOrderDto.xenditKey
      )

    if (!createdVirtualOrderData.isSucceed) {
      throw new HttpException(
        createdVirtualOrderData.msg,
        HttpStatus.BAD_REQUEST
      )
    }

    await this.linkService.createLink({
      callbackUrl: createVirtualPaymentOrderDto.callbackUrl,
      ref: createVirtualPaymentOrderDto.referenceId,
      paymentMethodId: createdVirtualOrderData.data.paymentMethodId,
      paymentRequestId: createdVirtualOrderData.data.paymentRequestId
    })

    return createdVirtualOrderData.data
  }

  async createPayout(createPayoutOrderDto: CreatePayoutOrderDto) {
    const createdPayoutOrderData =
      await this.virtualAdaptersService.createPayout(
        createPayoutOrderDto.amount,
        createPayoutOrderDto.customerId,
        createPayoutOrderDto.referenceId,
        createPayoutOrderDto.extraInfo,
        createPayoutOrderDto.channelCode,
        createPayoutOrderDto.bankAccountName,
        createPayoutOrderDto.bankAccountNo
      )

    if (!createdPayoutOrderData.isSucceed) {
      throw new HttpException(
        createdPayoutOrderData.msg,
        HttpStatus.BAD_REQUEST
      )
    }

    await this.linkService.createLink({
      callbackUrl: createPayoutOrderDto.callbackUrl,
      ref: createPayoutOrderDto.referenceId,
      payoutId: createdPayoutOrderData.data.payoutId
    })

    return createdPayoutOrderData.data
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
  //VOV5
  async createVAVov5(createVov5Dto: CreateVAVo5Dto) {
    const createdVAVov5Data = await this.vov5AdaptersService.createOrderVA(
      createVov5Dto.nameOfBeneficiary,
      createVov5Dto.requestId,
      createVov5Dto.amount,
      createVov5Dto.description
    )
    if (!createdVAVov5Data.isSucceed) {
      throw new HttpException(createdVAVov5Data.msg, HttpStatus.BAD_REQUEST)
    }

    await this.linkService.createLink({
      callbackUrl: createVov5Dto.callbackUrl,
      ref: createVov5Dto.requestId
    })

    return createdVAVov5Data.data
  }

  async transferVov5(transferVOV5Dto: TransferVOV5Dto) {
    const transferVov5Data = await this.vov5AdaptersService.transferVA(
      transferVOV5Dto.requestId,
      transferVOV5Dto.bankId,
      transferVOV5Dto.numberOfBeneficiary,
      transferVOV5Dto.nameOfBeneficiary,
      transferVOV5Dto.amount,
      transferVOV5Dto.description
    )

    if (!transferVov5Data.isSucceed) {
      throw new HttpException(transferVov5Data.msg, HttpStatus.BAD_REQUEST)
    }

    await this.linkService.createLink({
      callbackUrl: transferVOV5Dto.callbackUrl,
      ref: transferVOV5Dto.requestId
    })

    return transferVov5Data.data
  }
}
