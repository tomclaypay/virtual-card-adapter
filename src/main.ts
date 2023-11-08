import helmet from 'helmet'
import { Logger, ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { getServerIP } from './utils/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { VirtualInternalsModule } from './modules/aggregators/internals/virtual-internals/virtual-internals.module'
import { CardInternalsModule } from './modules/aggregators/internals/card-internals/card-internals.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.enableCors()
  app.use(helmet())
  app.useGlobalPipes(new ValidationPipe())

  // Kafka

  // Logger

  // Monitor

  // Swagger

  const internalOptions = new DocumentBuilder()
    .setTitle(' Internal Swagger')
    .setDescription('The Internal API description')
    .setVersion('1.0')
    .addBearerAuth()
    .build()

  const internalDocument = SwaggerModule.createDocument(app, internalOptions, {
    include: [CardInternalsModule, VirtualInternalsModule]
  })
  SwaggerModule.setup('swagger-internal', app, internalDocument)

  await app.listen('8080')

  const logger = new Logger('Main')

  logger.log(`REST port: 8080`)
  logger.log(`Server IP: ${await getServerIP()}`)
}
bootstrap()
