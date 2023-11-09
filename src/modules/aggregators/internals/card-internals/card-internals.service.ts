import { Injectable, OnModuleInit } from '@nestjs/common'
import { CreateCardOrderDto, GetCardOrderInfoDto } from './dto/request.dto'
import { CardAdaptersService } from '@/modules/adapters/card-adapters/card-adapters.service'

@Injectable()
export class CardInternalsService implements OnModuleInit {
  constructor(private readonly cardAdaptersService: CardAdaptersService) {}

  async onModuleInit() {
    console.log('CardInternalsService')
  }

  async getCardOrderDetail(getCardOrderInfoDto: GetCardOrderInfoDto) {
    console.log(getCardOrderInfoDto)
    const orderInfoData = await this.cardAdaptersService.getOrderInfo(
      getCardOrderInfoDto.cardBaseUrl,
      getCardOrderInfoDto.cardApiKey,
      getCardOrderInfoDto.cardPartnerCode,
      getCardOrderInfoDto.cardPublicKey,
      getCardOrderInfoDto.orderCode
    )

    return orderInfoData
  }

  async createCardOrder(createCardOrderDto: CreateCardOrderDto) {
    const createdCardOrderData =
      await this.cardAdaptersService.createPaymentOrder(
        createCardOrderDto.cardBaseUrl,
        createCardOrderDto.cardApiKey,
        createCardOrderDto.cardPartnerCode,
        createCardOrderDto.cardPublicKey,
        createCardOrderDto.paymentMethodCode,
        createCardOrderDto.transcode,
        createCardOrderDto.orderDescription,
        createCardOrderDto.amount,
        createCardOrderDto.buyerFullname,
        createCardOrderDto.buyerEmail,
        createCardOrderDto.buyerMobile,
        createCardOrderDto.buyerAddress,
        createCardOrderDto.returnUrl,
        createCardOrderDto.cancelUrl,
        createCardOrderDto.notifyUrl
      )

    return createdCardOrderData
  }
}
