import { Module } from '@nestjs/common';
import { ClientsController } from './clients.controller.js';
import { ClientsModule as MicroserviceClientsModule, Transport } from '@nestjs/microservices';
import { envs } from '../config/envs.js';
import { NatsModule } from '../transports/nats.module.js';

@Module({
  imports: [
    NatsModule
  ],
  controllers: [ClientsController],
  providers: [],
})
export class ClientsModule {}
