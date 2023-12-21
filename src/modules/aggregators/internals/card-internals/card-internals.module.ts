import { Module } from '@nestjs/common'
import { CardAdaptersModule } from '@/modules/adapters/card-adapters/card-adapters.module'

import { CardInternalsController } from './card-internals.controller'
import { CardInternalsService } from './card-internals.service'
import { ApiKeyStrategy } from '@/modules/common/strategies/api-key.strategy'

@Module({
  imports: [CardAdaptersModule],
  providers: [CardInternalsService, ApiKeyStrategy],
  controllers: [CardInternalsController]
})
export class CardInternalsModule {}
