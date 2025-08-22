import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import * as basicAuth from 'express-basic-auth';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const swaggerPassword = app.get(ConfigService).get('SWAGGER_PASSWORD');

  app.use(
    ['/api', '/api-json'],
    basicAuth({
      challenge: true,
      users: { admin: swaggerPassword },
    }),
  );

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('Portfolio')
    .setDescription('Portfolio API description')
    .setVersion('1.0')
    .addTag('portfolio')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  app.enableCors({
    origin: true,
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
