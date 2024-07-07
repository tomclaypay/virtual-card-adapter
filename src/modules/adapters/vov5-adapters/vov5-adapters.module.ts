import { Module } from '@nestjs/common'
import { Vov5AdaptersService } from './vov5-adapters.service'

@Module({
  imports: [],
  providers: [Vov5AdaptersService],
  exports: [Vov5AdaptersService],
  controllers: []
})
export class Vov5AdaptersModule {}
