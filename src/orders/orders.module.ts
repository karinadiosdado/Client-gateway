import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ORDERS_SERVICE } from '../config/service.js';
import { envs } from '../config/envs.js';
import { NatsModule } from '../transports/nats.module.js';

@Module({
  imports: [
    NatsModule
  ],
  controllers: [OrdersController],
  providers: [],
})
export class OrdersModule {}
