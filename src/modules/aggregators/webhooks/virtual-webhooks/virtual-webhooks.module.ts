import { Module } from '@nestjs/common'
import { VirtualWebhooksController } from './virtual-webhooks.controller'
import { VirtualWebhooksService } from './virtual-webhooks.service'
import {} from '@/modules/adapters/virtual-adapters/virtual-adapters.module'
import { ConfigModule } from '@nestjs/config'
import { LinkModule } from '@/modules/resources/link/link.module'

@Module({
  imports: [ConfigModule, LinkModule],
  providers: [VirtualWebhooksService],
  controllers: [VirtualWebhooksController]
})
export class VirtualWebhooksModule {}
