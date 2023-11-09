import { Injectable, OnModuleInit } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import fetch from 'node-fetch'
import { hashMd5Data, verifyData } from '@/utils/crypto'

@Injectable()
export class CardAdaptersService implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    console.log('CardAdaptersService')
  }

  async createPaymentOrder(
    cardBaseUrl: string,
    cardApiKey: string,
    cardPartnerCode: string,
    cardPublicKey: string,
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
      const url = `${cardBaseUrl}/bank-gate/api/v1/payment-order/create`

      const dataToHash = `${transcode}${cardPartnerCode}${cardApiKey}`
      const signature = await hashMd5Data(dataToHash)

      const payloadData = {
        transcode: transcode,
        partnerCode: cardPartnerCode,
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

      const signData = `${resData.data.transcode}${cardPartnerCode}${cardApiKey}`
      const isValid = await verifyData(
        cardPublicKey,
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

  async getOrderInfo(
    cardBaseUrl: string,
    cardApiKey: string,
    cardPartnerCode: string,
    cardPublicKey: string,
    transCode: string
  ) {
    try {
      const url = `${cardBaseUrl}/bank-gate/api/v1/payment-order/check`

      const dataToHash = `${transCode}${cardPartnerCode}${cardApiKey}`
      const signature = await hashMd5Data(dataToHash)

      const payloadData = {
        transcode: transCode,
        partnerCode: cardPartnerCode,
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

      const signData = `${resData.data.transcode}${cardPartnerCode}${cardApiKey}`
      const isValid = await verifyData(
        cardPublicKey,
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
