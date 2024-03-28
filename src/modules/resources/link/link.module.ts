import { Module } from '@nestjs/common'
import { LinkService } from './link.service'
import { MongooseModule } from '@nestjs/mongoose'
import { LinkSchema } from './link.schema'

@Module({
  imports: [MongooseModule.forFeature([{ name: 'Link', schema: LinkSchema }])],
  controllers: [],
  providers: [LinkService],
  exports: [LinkService]
})
export class LinkModule {}
