import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Link } from './link.interface'
import { createLinkDto } from './dto/request.dto'

@Injectable()
export class LinkService {
  constructor(@InjectModel('Link') private linkModel: Model<Link>) {}

  async createLink(createLinkDto: createLinkDto) {
    return this.linkModel.create(createLinkDto)
  }

  async getLink(referenceId: string) {
    return this.linkModel.findOne({
      ref: referenceId
    })
  }

  async deleteLink(referenceId: string) {
    return this.linkModel.findOneAndDelete({ ref: referenceId })
  }
}
