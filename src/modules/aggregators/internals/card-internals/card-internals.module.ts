import { Module } from '@nestjs/common'
import { CardAdaptersModule } from '@/modules/adapters/card-adapters/card-adapters.module'

import { CardInternalsController } from './card-internals.controller'
import { CardInternalsService } from './card-internals.service'

@Module({
  imports: [CardAdaptersModule],
  providers: [CardInternalsService],
  controllers: [CardInternalsController]
})
export class CardInternalsModule {}
