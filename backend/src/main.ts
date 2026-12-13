import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { join } from 'path';
import * as express from 'express';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/afisha');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.use(
    '/content/afisha',
    express.static(join(__dirname, '..', 'public', 'content', 'afisha')),
  );

  const config = app.get<{ port: number }>('APP_CONFIG');
  await app.listen(config.port);
}
bootstrap();
