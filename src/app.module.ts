import { Module } from '@nestjs/common'
import { loadConfig } from '@/config'
import { CardInternalsModule } from './modules/aggregators/internals/card-internals/card-internals.module'
import { VirtualInternalsModule } from './modules/aggregators/internals/virtual-internals/virtual-internals.module'

@Module({
  imports: [loadConfig(), CardInternalsModule, VirtualInternalsModule]
})
export class AppModule {}
