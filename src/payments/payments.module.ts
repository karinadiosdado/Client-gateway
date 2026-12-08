import { Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller.js';
import { NatsModule } from '../transports/nats.module.js';

@Module({
  imports: [NatsModule],
  controllers: [PaymentsController],
})
export class PaymentsModule {}
