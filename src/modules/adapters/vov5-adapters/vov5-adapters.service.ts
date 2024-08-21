import { generateVietQRURL } from '@/utils/common'
import { Injectable, OnModuleInit } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import axios from 'axios'
import * as crypto from 'crypto'
@Injectable()
export class Vov5AdaptersService implements OnModuleInit {
  private privateKey = ''
  private publicKey = ''
  private token = ''
  private baseUrl = ''
  private callbackUrl = ''
  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    this.privateKey = this.configService.get('VOV5_PRIVATE_KEY')
    this.publicKey = this.configService.get('VOV5_PUBLIC_KEY')
    this.token = this.configService.get('VOV5_TOKEN')
    this.baseUrl = this.configService.get('VOV5_BASE_URL')
    this.callbackUrl = this.configService.get('VOV5_CALLBACK_URL')
  }

  async createOrderVA(
    nameOfBeneficiary: string,
    requestId: string,
    amount: number,
    description: string
  ) {
    try {
      const url = `${this.baseUrl}/wallet/v1/create-va`

      const params = {
        requestId,
        nameOfBeneficiary,
        amount,
        description,
        callbackUrl: this.callbackUrl
      }
      console.log('paramsVOV5', params)

      const apiRes: any = await this.configAxios(url, params)
      console.log('resVOV5', apiRes)
      if (apiRes.isSignatureOk && apiRes.data.code === 1) {
        const data = {
          transCode: requestId,
          bankCode: apiRes.data.bankId,
          bankName: apiRes.data.bankName,
          bankAccountNo: apiRes.data.accountNumber,
          bankAccountName: apiRes.data.accountName,
          viertQr: generateVietQRURL(
            apiRes.data.bankId,
            apiRes.data.accountNumber,
            amount,
            apiRes.data.accountName,
            description
          )
        }
        return {
          isSucceed: true,
          msg: 'succeed',
          data
        }
      }

      return {
        isSucceed: false,
        msg: 'failed',
        data: {}
      }
    } catch (error) {
      return {
        isSucceed: false,
        msg: error.message,
        data: {}
      }
    }
  }

  async transferVA(
    requestId: string,
    bankId: string,
    numberOfBeneficiary: string,
    nameOfBeneficiary: string,
    amount: number,
    description: string = 'CK'
  ) {
    try {
      const url = `${this.baseUrl}/wallet/v1/transfer`

      const params = {
        requestId,
        ftType: 'ACC',
        numberOfBeneficiary,
        nameOfBeneficiary,
        amount,
        bankId,
        description
      }
      console.log('paramsVOV5', params)
      const apiRes: any = await this.configAxios(url, params)
      console.log('resVOV5', apiRes)
      if (apiRes.isSignatureOk && apiRes.data.code === 1) {
        const data = {
          transCode: requestId,
          bankCode: bankId,
          bankAccountNo: apiRes.data.numberOfBeneficiary,
          bankAccountName: apiRes.data.accountName,
          amount: apiRes.data.amount
        }
        return {
          isSucceed: true,
          msg: 'succeed',
          data
        }
      }
      return {
        isSucceed: false,
        msg: 'failed',
        data: {}
      }
    } catch (error) {
      return {
        isSucceed: false,
        msg: error.message,
        data: {}
      }
    }
  }

  async configAxios(url: string, params: any) {
    try {
      const data = JSON.stringify(params)
      const timestamp = new Date().getTime()

      let hash = crypto.createHash('sha256').update(data).digest('hex')
      const dataHash = crypto
        .createHash('sha256')
        .update(hash + '\n' + timestamp)
        .digest('hex')
      const signature = crypto
        .sign(
          'RSA-SHA256',
          Buffer.from(dataHash),
          Buffer.from(this.privateKey, 'base64')
        )
        .toString('base64url')
      const config = {
        method: 'POST',
        url,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `RSA-SHA256 Credential=${Buffer.from(
            this.token,
            'base64'
          )}, Timestamp=${timestamp},Signature=${signature}`
        },
        data,
        transformResponse: [
          function (data: any) {
            const hash = crypto.createHash('sha256').update(data).digest('hex')
            return {
              hash,
              json: JSON.parse(data)
            }
          }
        ]
      }

      const apiRes = await axios(config)
      const xSignature = apiRes.headers['x-signature']
      const isSignatureOk = crypto.verify(
        'RSA-SHA256',
        Buffer.from(apiRes.data.hash),
        Buffer.from(this.publicKey, 'base64'),
        Buffer.from(xSignature, 'base64url')
      )
      return {
        isSignatureOk,
        data: apiRes.data.json
      }
    } catch (error) {
      console.log('error', error)
    }
  }
}
