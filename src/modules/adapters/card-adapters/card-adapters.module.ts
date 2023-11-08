import { Module } from '@nestjs/common'
import { CardAdaptersService } from './card-adapters.service'

@Module({
  imports: [],
  providers: [CardAdaptersService],
  exports: [CardAdaptersService],
  controllers: []
})
export class CardAdaptersModule {}
