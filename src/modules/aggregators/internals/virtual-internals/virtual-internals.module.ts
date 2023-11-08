import { Module } from '@nestjs/common'
import { VirtualInternalsController } from './virtual-internals.controller'
import { VirtualInternalsService } from './virtual-internals.service'
import { VirtualAdaptersModule } from '@/modules/adapters/virtual-adapters/virtual-adapters.module'

@Module({
  imports: [VirtualAdaptersModule],
  providers: [VirtualInternalsService],
  controllers: [VirtualInternalsController]
})
export class VirtualInternalsModule {}
