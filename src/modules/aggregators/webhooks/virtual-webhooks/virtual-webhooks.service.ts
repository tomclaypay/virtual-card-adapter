import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { HandleVirtualWebhookDto } from './dto/request.dto'

@Injectable()
export class VirtualWebhooksService {
  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {}

  async handleVirtualWebhook(handleVirtualWebhookDto: HandleVirtualWebhookDto) {
    try {
      console.info('object :>> ', handleVirtualWebhookDto)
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
