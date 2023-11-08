import { Injectable, UnauthorizedException } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'
import Strategy from 'passport-headerapikey'
import { AuthService } from './auth.service'

@Injectable()
export class HeaderApiKeyStrategy extends PassportStrategy(
  Strategy,
  'api-key'
) {
  constructor(private authService: AuthService) {
    super({ header: 'Api-Key', prefix: '' }, true, (apiKey, done) => {
      return this.validate(apiKey, done)
    })
  }

  async validate(
    apiKey: string,
    done: (error: Error, data) => Record<string, never>
  ) {
    const isValidApiKey = await this.authService.validateApiKey(apiKey)

    if (isValidApiKey) {
      done(null, true)
    }

    done(new UnauthorizedException(), null)
  }
}
