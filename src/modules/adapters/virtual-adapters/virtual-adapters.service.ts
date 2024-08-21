import { Injectable, OnModuleInit } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import fetch from 'node-fetch'
import { hashMd5Data, verifyData } from '@/utils/crypto'
import { generateVietQRURL } from '@/utils/common'
import { find, isEmpty } from 'lodash'

@Injectable()
export class VirtualAdaptersService implements OnModuleInit {
  private token = ''
  private xenditTokens = ''
  private xenditKeys = ''
  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    console.log('VirtualAdaptersService')
    this.token = this.configService.get('XENDIT_TOKEN')
    this.xenditTokens = this.configService.get('XENDIT_TOKENS').split(',')
    this.xenditKeys = this.configService.get('XENDIT_KEYS').split(',')
  }

  async createCollectCashOrder(
    virtualBaseUrl: string,
    virtualApiKey: string,
    virtualPartnerCode: string,
    virtualPublicKey: string,
    virtualAccountName: string,
    virtualBankCode: string,
    transCode: string,
    orderDescription: string,
    amount: number,
    notifyUrl: string,
    extraInfo: string
  ) {
    try {
      const url = `${virtualBaseUrl}/bank-gate/api/v1/order-collectcash/create`

      const dataToHash = `${transCode}${virtualPartnerCode}${virtualApiKey}`
      const signature = await hashMd5Data(dataToHash)

      const payloadData = {
        transcode: transCode,
        partnerCode: virtualPartnerCode,
        serviceCode: 'COLLECTCASH',
        orderDescription: orderDescription,
        buyerFullname: virtualAccountName,
        amount: amount,
        bankCode: virtualBankCode,
        notifyUrl: notifyUrl,
        extraInfo: extraInfo || 'extraInfo',
        requestSignature: signature
      }
      console.log(
        `payloadData CollectCash ${payloadData.transcode}`,
        payloadData
      )

      const resData = await this.fetchApi(url, JSON.stringify(payloadData))
      console.log(`resData CollectCash ${transCode}`, resData)

      if (!resData.isSucceed) {
        throw new Error(resData.msg)
      }

      if (resData.data.responseCode != 1) {
        throw new Error(
          `Error code: ${resData.data.responseCode} - ${resData.data.responseMessage}`
        )
      }

      const signData = `${resData.data.transcode}${virtualPartnerCode}${virtualApiKey}`
      const isValid = await verifyData(
        virtualPublicKey,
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

  async getCollectCashOrderInfo(
    virtualBaseUrl: string,
    virtualApiKey: string,
    virtualPartnerCode: string,
    virtualPublicKey: string,
    transCode: string
  ) {
    try {
      const url = `${virtualBaseUrl}/bank-gate/api/v1/order-collectcash/check`

      const dataToHash = `${transCode}${virtualPartnerCode}${virtualApiKey}`
      const signature = await hashMd5Data(dataToHash)

      const payloadData = {
        transcode: transCode,
        serviceCode: 'COLLECTCASH',
        partnerCode: virtualPartnerCode,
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

      const signData = `${resData.data.transcode}${virtualPartnerCode}${virtualApiKey}`
      const isValid = await verifyData(
        virtualPublicKey,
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

  async createPayCashOrder(
    virtualBaseUrl: string,
    virtualApiKey: string,
    virtualPartnerCode: string,
    virtualPublicKey: string,
    transCode: string,
    bankCode: string,
    bankAccountNo: string,
    bankAccountName: string,
    amount: number,
    bankTransferContent: string,
    notifyUrl: string,
    extraInfo: string
  ) {
    try {
      const url = `${virtualBaseUrl}/bank-gate/api/v1/order-paycash/create`

      const dataToHash = `${transCode}${virtualPartnerCode}${virtualApiKey}`
      const signature = await hashMd5Data(dataToHash)

      const payloadData = {
        transcode: transCode,
        partnerCode: virtualPartnerCode,
        serviceCode: 'PAYCASH',
        amount: amount,
        bankCode,
        bankAccountNo,
        bankAccountName,
        bankTransferContent,
        extraInfo: extraInfo || 'extraInfo',
        requestSignature: signature,
        notifyUrl
      }
      console.log(`payloadData Paycash ${payloadData.transcode}`, payloadData)
      const resData = await this.fetchApi(url, JSON.stringify(payloadData))
      console.log(`resDataPaycash ${payloadData.transcode}`, resData)

      if (!resData.isSucceed) {
        throw new Error(resData.msg)
      }

      if (resData.data.responseCode != 1) {
        throw new Error(
          `Error code: ${resData.data.responseCode} - ${resData.data.responseMessage}`
        )
      }

      const signData = `${resData.data.transcode}${virtualPartnerCode}${virtualApiKey}`
      const isValid = await verifyData(
        virtualPublicKey,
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
          bankAccountNo: resData.data.bankAccountNo,
          bankAccountName: resData.data.bankAccountName,
          bankTransferContent: resData.data.bankTransferContent,
          amount: resData.data.amount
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

  async getPayCashOrderInfo(
    virtualBaseUrl: string,
    virtualApiKey: string,
    virtualPartnerCode: string,
    virtualPublicKey: string,
    transCode: string
  ) {
    try {
      const url = `${virtualBaseUrl}/bank-gate/api/v1/order-paycash/check`

      const dataToHash = `${transCode}${virtualPartnerCode}${virtualApiKey}`
      const signature = await hashMd5Data(dataToHash)

      const payloadData = {
        transcode: transCode,
        serviceCode: 'PAYCASH',
        partnerCode: virtualPartnerCode,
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

      const signData = `${resData.data.transcode}${virtualPartnerCode}${virtualApiKey}`
      const isValid = await verifyData(
        virtualPublicKey,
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
  //Xendit
  async createVirtualPaymentOrder(
    amount: number,
    currency: string,
    customerId: string,
    referenceId: string,
    extraInfo: string,
    channelCode: string,
    virtualAccountName: string,
    xenditKey: string
  ) {
    try {
      const url = `https://api.xendit.co/payment_requests`

      const payloadData = {
        amount: amount,
        currency,
        customer_id: isEmpty(customerId) ? null : customerId,
        reference_id: referenceId,
        payment_method: {
          type: 'VIRTUAL_ACCOUNT',
          reusability: 'ONE_TIME_USE',
          virtual_account: {
            channel_code: channelCode,
            amount: amount,
            channel_properties: {
              customer_name: virtualAccountName
            }
          }
        },
        description: extraInfo || 'extraInfo'
      }

      const resData = await this.fetchXenditApi(
        url,
        JSON.stringify(payloadData),
        xenditKey
      )
      console.log(
        `resData Virtual Payment Xendit ${payloadData.reference_id}`,
        resData
      )

      if (!resData.isSucceed) {
        throw new Error(resData.msg)
      }

      return {
        isSucceed: true,
        msg: 'Succeed',
        data: {
          transCode: resData.data.reference_id,
          bankCode: resData.data.payment_method.virtual_account.channel_code,
          bankName: resData.data.payment_method.virtual_account.channel_code,
          bankAccountNo:
            resData.data.payment_method.virtual_account.channel_properties
              .virtual_account_number,
          bankAccountName:
            resData.data.payment_method.virtual_account.channel_properties
              .customer_name,
          bankTransferContent: resData.data.description,
          amount: resData.data.amount,
          viertQr: generateVietQRURL(
            channelCode,
            resData.data.payment_method.virtual_account.channel_properties
              .virtual_account_number,
            resData.data.amount,
            virtualAccountName,
            extraInfo
          ),
          paymentRequestId: resData.data.id,
          paymentMethodId: resData.data.payment_method.id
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

  async createPayout(
    amount: number,
    customerId: string,
    referenceId: string,
    extraInfo: string,
    channelCode: string,
    bankAccountName: string,
    bankAccountNo: string
  ) {
    try {
      const url = `https://api.xendit.co/v2/payouts`

      const payloadData = {
        reference_id: referenceId,
        channel_code: channelCode,
        channel_properties: {
          account_holder_name: bankAccountName,
          account_number: bankAccountNo
        },
        amount,
        currency: 'VND',
        description: extraInfo || 'extraInfo'
      }

      const resData = await this.fetchApi(url, JSON.stringify(payloadData))
      console.log('resData', resData)

      if (!resData.isSucceed) {
        throw new Error(resData.msg)
      }

      return {
        isSucceed: true,
        msg: 'Succeed',
        data: {
          transCode: resData.data.reference_id,
          bankCode: resData.data.payment_method.virtual_account.channel_code,
          bankAccountNo:
            resData.data.payment_method.virtual_account.channel_properties
              .virtual_account_number,
          bankAccountName:
            resData.data.payment_method.virtual_account.channel_properties
              .customer_name,
          bankTransferContent: resData.data.description,
          amount: resData.data.amount,
          payoutId: resData.data.id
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

  async getAvailableVirtualAccountBank(code: string) {
    try {
      const apiRes = await fetch(
        'https://api.xendit.co/available_virtual_account_banks',
        {
          method: 'GET',
          headers: {
            'Content-type': 'application/json',
            Authorization: 'Basic ' + this.token
          }
        }
      )

      const resData = await apiRes.json()

      if (!resData.isSucceed) {
        throw new Error(resData.msg)
      }

      return find(resData.data, (x) => x.code === code)
    } catch (error) {
      return {}
    }
  }
  //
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

  private async fetchXenditApi(url: string, data: string, xenditKey: string) {
    try {
      let xenditKeyIndex = 0
      if (xenditKey) {
        xenditKeyIndex = this.xenditKeys.indexOf(xenditKey)
      }

      const apiRes = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-type': 'application/json',
          Authorization: 'Basic ' + this.xenditTokens[xenditKeyIndex]
        },
        body: data
      })

      const resData = await apiRes.json()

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
