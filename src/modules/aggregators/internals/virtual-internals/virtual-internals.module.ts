import { Module } from '@nestjs/common'
import { VirtualInternalsController } from './virtual-internals.controller'
import { VirtualInternalsService } from './virtual-internals.service'
import { VirtualAdaptersModule } from '@/modules/adapters/virtual-adapters/virtual-adapters.module'
import { ApiKeyStrategy } from '@/modules/common/strategies/api-key.strategy'
import { LinkModule } from '@/modules/resources/link/link.module'

@Module({
  imports: [VirtualAdaptersModule, LinkModule],
  providers: [VirtualInternalsService, ApiKeyStrategy],
  controllers: [VirtualInternalsController]
})
export class VirtualInternalsModule {}
