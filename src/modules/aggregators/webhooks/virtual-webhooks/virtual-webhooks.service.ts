import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { HandleVirtualWebhookDto } from './dto/request.dto'
import { fibonacci, sleep } from '@/utils/common'
import fetch from 'node-fetch'
import { LinkService } from '@/modules/resources/link/link.service'

@Injectable()
export class VirtualWebhooksService {
  constructor(
    private readonly configService: ConfigService,
    private linkService: LinkService
  ) {}

  async onModuleInit() {}

  async handleVirtualWebhook(handleVirtualWebhookDto: HandleVirtualWebhookDto) {
    try {
      console.log('handleVirtualWebhook', handleVirtualWebhookDto)
      const link = await this.linkService.getLink(
        handleVirtualWebhookDto.data['reference_id']
      )
      await this.sendCallback(link.callbackUrl, handleVirtualWebhookDto)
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

          if (resData.ok) {
            await this.linkService.deleteLink(data.data['reference_id'])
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
