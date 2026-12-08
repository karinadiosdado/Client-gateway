import { Module } from '@nestjs/common';
import { NatsModule } from '../transports/nats.module.js';
import { AuthController } from './auth.controller.js';

@Module({
  imports: [NatsModule],
  controllers: [AuthController],
  providers: [],
})
export class AuthModule {}
