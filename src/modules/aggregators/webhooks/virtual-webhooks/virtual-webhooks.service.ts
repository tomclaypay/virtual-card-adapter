import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { HandleVirtualWebhookDto } from './dto/request.dto'
import { fibonacci, sleep } from '@/utils/common'
import fetch from 'node-fetch'
import { LinkService } from '@/modules/resources/link/link.service'
import { signData } from '@/utils/crypto'

@Injectable()
export class VirtualWebhooksService {
  private webhookPrivateKey = ''
  constructor(
    private readonly configService: ConfigService,
    private linkService: LinkService
  ) {}

  async onModuleInit() {
    this.webhookPrivateKey = this.configService.get('WEBHOOK_PRIVATE_KEY')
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
        responseSignature: Buffer.from(responseSignature).toString('base64')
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

  private async sendCallback(url: string, data: any) {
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
          console.log('data', data)
          console.log('res', resData)

          if (resData.ok) {
            // await this.linkService.deleteLink(data.data['reference_id'])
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
}
