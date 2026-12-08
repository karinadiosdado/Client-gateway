import { Module } from '@nestjs/common';
import { CategoriesController } from './categories.controller.js';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { NatsModule } from '../transports/nats.module.js';

@Module({
  imports: [
    NatsModule
  ],
  controllers: [CategoriesController],
  providers: [],
})
export class CategoriesModule {}
