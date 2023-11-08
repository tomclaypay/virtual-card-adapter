import { Global, Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { HeaderApiKeyStrategy } from './auth-header-api-key.strategy'
import { AuthService } from './auth.service'

@Global()
@Module({
  imports: [ConfigModule],
  providers: [HeaderApiKeyStrategy, AuthService],
  exports: [AuthService]
})
export class AuthModule {}
