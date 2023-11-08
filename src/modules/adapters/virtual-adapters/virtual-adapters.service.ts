import { Injectable, OnModuleInit } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import fetch from 'node-fetch'
import { hashMd5Data, verifyData } from '@/utils/crypto'

@Injectable()
export class VirtualAdaptersService implements OnModuleInit {
  private virtualBaseUrl = ''
  private virtualPartnerCode = ''
  private virtualApiKey = ''
  private virtualPublicKey = ''
  private virtualAccountName = ''
  private virtualBankCode = ''

  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    this.virtualBaseUrl = this.configService.get('VIRTUAL_BASE_URL')
    this.virtualApiKey = this.configService.get('VIRTUAL_API_KEY')
    this.virtualPartnerCode = this.configService.get('VIRTUAL_PARTNER_CODE')
    this.virtualPublicKey = this.configService.get('VIRTUAL_PUBLIC_KEY')
    this.virtualAccountName = this.configService.get('VIRTUAL_ACCOUNT_NAME')
    this.virtualBankCode = this.configService.get('VIRTUAL_BANK_CODE')
  }

  async createCollectCashOrder(
    transCode: string,
    orderDescription: string,
    amount: number,
    notifyUrl: string
  ) {
    try {
      const url = `${this.virtualBaseUrl}/bank-gate/api/v1/order-collectcash/create`

      const dataToHash = `${transCode}${this.virtualPartnerCode}${this.virtualApiKey}`
      const signature = await hashMd5Data(dataToHash)
      const extraInfo = 'extraInfo'

      const payloadData = {
        transcode: transCode,
        partnerCode: this.virtualPartnerCode,
        serviceCode: 'COLLECTCASH',
        orderDescription: orderDescription,
        buyerFullname: this.virtualAccountName,
        amount: amount,
        bankCode: this.virtualBankCode,
        notifyUrl: notifyUrl,
        extraInfo,
        requestSignature: signature
      }
      // console.log(payloadData)

      const resData = await this.fetchApi(url, JSON.stringify(payloadData))
      console.log('resData', resData)

      if (!resData.isSucceed) {
        throw new Error(resData.msg)
      }

      if (resData.data.responseCode != 1) {
        throw new Error(
          `Error code: ${resData.data.responseCode} - ${resData.data.responseMessage}`
        )
      }

      const signData = `${resData.data.transcode}${this.virtualPartnerCode}${this.virtualApiKey}`
      const isValid = await verifyData(
        this.virtualPublicKey,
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
          bankCode: resData.data.bankCode,
          bankName: resData.data.bankName,
          bankAccountNo: resData.data.bankAccountNo,
          bankAccountName: resData.data.bankAccountName,
          viertQr: resData.data.viertQr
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

  async getCollectCashOrderInfo(transCode: string) {
    try {
      const url = `${this.virtualBaseUrl}/bank-gate/api/v1/order-collectcash/check`

      const dataToHash = `${transCode}${this.virtualPartnerCode}${this.virtualApiKey}`
      const signature = await hashMd5Data(dataToHash)

      const payloadData = {
        transcode: transCode,
        serviceCode: 'COLLECTCASH',
        partnerCode: this.virtualPartnerCode,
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

      const signData = `${resData.data.transcode}${this.virtualPartnerCode}${this.virtualApiKey}`
      const isValid = await verifyData(
        this.virtualPublicKey,
        resData.data.responseSignature,
        signData
      )
      if (!isValid) {
        throw new Error('Invalid response')
      }

      return {
        isSucceed: true,
        msg: 'Succeed',
        data: resData.data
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
