import { Injectable, UnauthorizedException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportStrategy } from '@nestjs/passport'
import Strategy from 'passport-headerapikey'

@Injectable()
export class ApiKeyStrategy extends PassportStrategy(Strategy, 'api-key') {
  constructor(private readonly configService: ConfigService) {
    super(
      { header: 'X-API-KEY', prefix: '' },
      true,
      (apiKey: string, done: any) => {
        return this.validate(apiKey, done)
      }
    )
  }

  async validate(
    apiKey: string,
    done: (error: Error, data) => Record<string, never>
  ) {
    const envApiKeys = this.configService.get('API_KEYS').split(',')
    console.log(envApiKeys)

    if (!envApiKeys.includes(apiKey)) {
      throw new UnauthorizedException()
    }
    return done(null, apiKey)
  }
}
