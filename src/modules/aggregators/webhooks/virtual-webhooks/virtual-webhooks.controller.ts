import {
  Body,
  Controller,
  Post,
  UsePipes,
  ValidationPipe
} from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'

import { VirtualWebhooksService } from './virtual-webhooks.service'
import { HandleVirtualWebhookDto } from './dto/request.dto'

@ApiTags('Webhook')
@Controller()
export class VirtualWebhooksController {
  constructor(private virtualWebhooksService: VirtualWebhooksService) {}

  @UsePipes(new ValidationPipe({ transform: true }))
  @Post('webhooks/virtual')
  async handleVirtualWebhook(
    @Body() handleVirtualWebhookDto: HandleVirtualWebhookDto
  ) {
    return this.virtualWebhooksService.handleVirtualWebhook(
      handleVirtualWebhookDto
    )
  }
}
