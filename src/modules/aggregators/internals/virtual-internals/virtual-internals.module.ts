import { Module } from '@nestjs/common'
import { VirtualInternalsController } from './virtual-internals.controller'
import { VirtualInternalsService } from './virtual-internals.service'
import { VirtualAdaptersModule } from '@/modules/adapters/virtual-adapters/virtual-adapters.module'
import { ApiKeyStrategy } from '@/modules/common/strategies/api-key.strategy'
import { LinkModule } from '@/modules/resources/link/link.module'
import { Vov5AdaptersModule } from '@/modules/adapters/vov5-adapters/vov5-adapters.module'

@Module({
  imports: [VirtualAdaptersModule, LinkModule, Vov5AdaptersModule],
  providers: [VirtualInternalsService, ApiKeyStrategy],
  controllers: [VirtualInternalsController]
})
export class VirtualInternalsModule {}
