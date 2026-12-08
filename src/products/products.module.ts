import { Module } from '@nestjs/common';
import { ProductController } from './products.controller.js';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envs } from '../config/envs.js';
import { NATS_SERVICE } from '../config/service.js';
import { NatsModule } from '../transports/nats.module.js';

@Module({
  imports:[
        NatsModule
    ],
  controllers: [ProductController],
  providers: [],
})
export class ProductsModule {}
