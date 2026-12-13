import { ConfigService } from '@nestjs/config';

export interface AppConfig {
  port: number;
  database: {
    driver: string;
    url: string;
  };
}

export const configProvider = {
  provide: 'APP_CONFIG',
  inject: [ConfigService],
  useFactory: (configService: ConfigService): AppConfig => {
    const port = Number(configService.get<string>('PORT', '3000'));

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error('Переменная PORT должна быть целым числом от 1 до 65535');
    }

    return {
      port,
      database: {
        driver: configService.get<string>('DATABASE_DRIVER', 'mongodb'),
        url: configService.get<string>('DATABASE_URL', ''),
      },
    };
  },
};
