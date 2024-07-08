import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import {
  HandleCreateVAVov5WebhookDto,
  HandleTransferVov5WebhookDto,
  HandleVirtualWebhookDto
} from './dto/request.dto'
import { fibonacci, sleep } from '@/utils/common'
import fetch from 'node-fetch'
import { LinkService } from '@/modules/resources/link/link.service'
import { signData } from '@/utils/crypto'
import * as crypto from 'crypto'

@Injectable()
export class VirtualWebhooksService {
  private webhookPrivateKey = ''
  private vov5PublicKey = ''
  constructor(
    private readonly configService: ConfigService,
    private linkService: LinkService
  ) {}

  async onModuleInit() {
    this.webhookPrivateKey = this.configService.get('WEBHOOK_PRIVATE_KEY')
    this.vov5PublicKey = this.configService.get('VOV5_PUBLIC_KEY')
  }

  async handleVirtualWebhook(handleVirtualWebhookDto: HandleVirtualWebhookDto) {
    try {
      console.log('handleVirtualWebhook', handleVirtualWebhookDto)
      const link = await this.linkService.getLink(
        handleVirtualWebhookDto.data['reference_id']
      )
      if (!link) {
        return
      }
      const data = link.paymentRequestId
        ? `${link.ref}${link.paymentRequestId}`
        : `${link.ref}${link.payoutId}`

      const responseSignature = await signData(this.webhookPrivateKey, data)
      await this.sendCallback(link.callbackUrl, {
        ...handleVirtualWebhookDto,
        responseSignature: responseSignature
      })

      return {
        isSucceed: true,
        msg: 'Succeed',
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

  private async sendCallback(url: string, data: any, refId?: string) {
    const fibs = fibonacci(5)

    for (const key in fibs) {
      if (Object.prototype.hasOwnProperty.call(fibs, key)) {
        const fib = fibs[key]
        try {
          const resData = await fetch(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(data),
            timeout: 10000
          })

          if (resData.ok) {
            if (refId) {
              await this.linkService.deleteLink(refId)
            } else {
              await this.linkService.deleteLink(data.data['reference_id'])
            }
            console.log('Send callback succeed.')
            return
          }
        } catch (error) {
          console.log(error.message)
        }

        sleep(fib * 1000)
      }
    }
  }

  async handleCreateVAVov5Webhook(
    req: Request,
    handleCreateVAVov5WebhookDto: HandleCreateVAVov5WebhookDto
  ) {
    try {
      console.log('handleCreateVAVov5WebhookDto', handleCreateVAVov5WebhookDto)

      let signature = req.headers['x-signature']
      const dataHash = crypto
        .createHash('sha256')
        .update(JSON.stringify(handleCreateVAVov5WebhookDto))
        .digest('hex')
      console.log('dataHash', dataHash)
      console.log('signature', signature)
      console.log('vov5PublicKey', this.vov5PublicKey)
      let isSignatureOk = crypto.verify(
        'RSA-SHA256',
        Buffer.from(dataHash),
        Buffer.from(this.vov5PublicKey, 'base64'),
        Buffer.from(signature, 'base64url')
      )

      if (!isSignatureOk) {
        console.log('Invalid signature')
        throw new Error('Invalid signature')
      }
      const link = await this.linkService.getLink(
        handleCreateVAVov5WebhookDto.vaRequestId
      )
      if (!link) {
        return
      }

      const responseSignature = await signData(
        this.webhookPrivateKey,
        JSON.stringify(handleCreateVAVov5WebhookDto)
      )
      await this.sendCallback(
        link.callbackUrl,
        {
          ...handleCreateVAVov5WebhookDto,
          responseSignature: responseSignature
        },
        handleCreateVAVov5WebhookDto.vaRequestId
      )
      return {
        isSucceed: true,
        msg: 'Succeed',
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

  async handleTransferVov5Webhook(
    req: Request,
    handleTransferVov5WebhookDto: HandleTransferVov5WebhookDto
  ) {
    try {
      let signature = req.headers['x-signature']
      const dataHash = crypto
        .createHash('sha256')
        .update(JSON.stringify(handleTransferVov5WebhookDto))
        .digest('hex')

      console.log('dataHash', dataHash)
      console.log('signature', signature)
      console.log('vov5PublicKey', this.vov5PublicKey)

      let isSignatureOk = crypto.verify(
        'RSA-SHA256',
        Buffer.from(dataHash),
        Buffer.from(this.vov5PublicKey, 'base64'),
        Buffer.from(signature, 'base64url')
      )

      if (!isSignatureOk) {
        console.log('Invalid signature')
        throw new Error('Invalid signature')
      }

      console.log('handleTransferVov5WebhookDto', handleTransferVov5WebhookDto)
      const link = await this.linkService.getLink(
        handleTransferVov5WebhookDto.requestId
      )
      if (!link) {
        return
      }

      const responseSignature = await signData(
        this.webhookPrivateKey,
        JSON.stringify(handleTransferVov5WebhookDto)
      )
      await this.sendCallback(
        link.callbackUrl,
        {
          ...handleTransferVov5WebhookDto,
          responseSignature: responseSignature
        },
        handleTransferVov5WebhookDto.requestId
      )
      return {
        isSucceed: true,
        msg: 'Succeed',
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
}
