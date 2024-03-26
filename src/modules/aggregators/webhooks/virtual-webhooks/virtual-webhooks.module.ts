import { Module } from '@nestjs/common'
import { VirtualWebhooksController } from './virtual-webhooks.controller'
import { VirtualWebhooksService } from './virtual-webhooks.service'
import {} from '@/modules/adapters/virtual-adapters/virtual-adapters.module'
import { ConfigService } from '@nestjs/config'

@Module({
  imports: [ConfigService],
  providers: [VirtualWebhooksService],
  controllers: [VirtualWebhooksController]
})
export class VirtualWebhooksModule {}
