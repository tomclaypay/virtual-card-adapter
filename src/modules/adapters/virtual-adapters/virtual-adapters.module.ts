import { Module } from '@nestjs/common'
import { VirtualAdaptersService } from './virtual-adapters.service'

@Module({
  imports: [],
  providers: [VirtualAdaptersService],
  exports: [VirtualAdaptersService],
  controllers: []
})
export class VirtualAdaptersModule {}
