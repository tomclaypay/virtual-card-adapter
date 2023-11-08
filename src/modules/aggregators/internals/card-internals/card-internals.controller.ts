import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  UsePipes,
  ValidationPipe
} from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import { CardInternalsService } from './card-internals.service'
import { CreateCardOrderDto, GetCardOrderInfoDto } from './dto/request.dto'
// import { ApiKeyAuthGuard } from '@/modules/resources/auth/auth-header-api-key.guard'

@ApiTags('Internal')
@Controller('internals/card')
export class CardInternalsController {
  constructor(private cardInternalsService: CardInternalsService) {}

  @UsePipes(new ValidationPipe({ transform: true }))
  // @UseGuards(ApiKeyAuthGuard)
  @Get('get-order-info')
  async getCardOrderDetail(@Body() getCardOrderInfoDto: GetCardOrderInfoDto) {
    return this.cardInternalsService.getCardOrderDetail(getCardOrderInfoDto)
  }

  @UsePipes(new ValidationPipe({ transform: true }))
  // @UseGuards(ApiKeyAuthGuard)
  @Post('create-order')
  async createCardOrder(@Body() createCardOrderDto: CreateCardOrderDto) {
    return this.cardInternalsService.createCardOrder(createCardOrderDto)
  }
}
