import { Module } from '@nestjs/common'
import { loadConfig } from '@/config'
import { CardInternalsModule } from './modules/aggregators/internals/card-internals/card-internals.module'
import { VirtualInternalsModule } from './modules/aggregators/internals/virtual-internals/virtual-internals.module'
import { VirtualWebhooksModule } from './modules/aggregators/webhooks/virtual-webhooks/virtual-webhooks.module'

@Module({
  imports: [
    loadConfig(),
    CardInternalsModule,
    VirtualInternalsModule,
    VirtualWebhooksModule
  ]
})
export class AppModule {}
