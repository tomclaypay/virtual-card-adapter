import { Injectable, OnModuleInit } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import fetch from 'node-fetch'
import { hashMd5Data, verifyData } from '@/utils/crypto'

@Injectable()
export class CardAdaptersService implements OnModuleInit {
  private cardBaseUrl = ''
  private cardPartnerCode = ''
  private cardApiKey = ''
  private cardPublicKey = ''

  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    this.cardBaseUrl = this.configService.get('CARD_BASE_URL')
    this.cardApiKey = this.configService.get('CARD_API_KEY')
    this.cardPartnerCode = this.configService.get('CARD_PARTNER_CODE')
    this.cardPublicKey = this.configService.get('CARD_PUBLIC_KEY')
  }

  async createPaymentOrder(
    paymentMethodCode: string,
    transcode: string,
    orderDescription: string,
    amount: number,
    buyerFullname: string,
    buyerEmail: string,
    buyerMobile: string,
    buyerAddress: string,
    returnUrl: string,
    cancelUrl: string,
    notifyUrl: string
  ) {
    try {
      const url = `${this.cardBaseUrl}/bank-gate/api/v1/payment-order/create`

      const dataToHash = `${transcode}${this.cardPartnerCode}${this.cardApiKey}`
      const signature = await hashMd5Data(dataToHash)

      const payloadData = {
        transcode: transcode,
        partnerCode: this.cardPartnerCode,
        serviceCode: 'PAYMENT',
        paymentMethodCode: paymentMethodCode,
        amount: amount,
        buyerFullname: buyerFullname,
        buyerEmail: buyerEmail,
        buyerMobile: buyerMobile,
        buyerAddress: buyerAddress,
        orderDescription: orderDescription,
        returnUrl: returnUrl,
        cancelUrl: cancelUrl,
        notifyUrl: notifyUrl,
        requestSignature: signature
      }
      // console.log(payloadData)

      const resData = await this.fetchApi(url, JSON.stringify(payloadData))
      // console.log('resData', resData)

      if (!resData.isSucceed) {
        throw new Error(resData.msg)
      }

      if (resData.data.responseCode != 1) {
        throw new Error(
          `Error code: ${resData.data.responseCode} - ${resData.data.responseMessage}`
        )
      }

      const signData = `${resData.data.transcode}${this.cardPartnerCode}${this.cardApiKey}`
      const isValid = await verifyData(
        this.cardPublicKey,
        resData.data.responseSignature,
        signData
      )
      if (!isValid) {
        throw new Error('Invalid response')
      }

      return {
        isSucceed: true,
        msg: 'Succeed',
        data: {
          requestId: resData.data.transcode,
          checkoutUrl: resData.data.checkoutUrl
        }
      }
    } catch (error) {
      // console.log('createOrder Error', error)
      return {
        isSucceed: false,
        msg: error.message,
        data: {}
      }
    }
  }

  async getOrderInfo(transCode: string) {
    try {
      const url = `${this.cardBaseUrl}/bank-gate/api/v1/payment-order/check`

      const dataToHash = `${transCode}${this.cardPartnerCode}${this.cardApiKey}`
      const signature = await hashMd5Data(dataToHash)

      const payloadData = {
        transcode: transCode,
        partnerCode: this.cardPartnerCode,
        serviceCode: 'PAYMENT',
        orderTranscode: transCode,
        requestSignature: signature
      }

      const resData = await this.fetchApi(url, JSON.stringify(payloadData))
      if (!resData.isSucceed) {
        throw new Error(resData.msg)
      }

      if (resData.data.responseCode != 1) {
        throw new Error(
          `Error code: ${resData.data.responseCode} - ${resData.data.responseMessage}`
        )
      }

      const signData = `${resData.data.transcode}${this.cardPartnerCode}${this.cardApiKey}`
      const isValid = await verifyData(
        this.cardPublicKey,
        resData.data.responseSignature,
        signData
      )
      if (!isValid) {
        throw new Error('Invalid response')
      }

      return {
        isSucceed: true,
        msg: 'Succeed',
        data: {
          transCode: resData.data.transcode,
          orderDetail: resData.data.orderDetail
        }
      }
    } catch (error) {
      return {
        isSucceed: false,
        msg: error.message,
        data: {}
      }
    }
  }

  private async fetchApi(url: string, data: string) {
    try {
      const apiRes = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-type': 'application/json'
        },
        body: data
      })

      const resData = await apiRes.json()
      // console.log('resData', resData)

      return {
        isSucceed: true,
        msg: 'succeed',
        data: resData
      }
    } catch (error) {
      return {
        isSucceed: false,
        msg: error.message,
        data: {}
      }
    }
  }
}
