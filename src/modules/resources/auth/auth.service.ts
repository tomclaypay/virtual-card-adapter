import { Injectable, OnModuleInit } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class AuthService implements OnModuleInit {
  private apiKeys = []

  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    this.apiKeys = this.configService.get('API_KEYS').split(',')
  }
  async validateApiKey(apiKey: string) {
    return this.apiKeys.includes(apiKey)
  }
}
