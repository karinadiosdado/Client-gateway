import { Module } from '@nestjs/common';
import { MoviesController } from './movies.controller.js';
import { NatsModule } from '../transports/nats.module.js';

@Module({
  imports: [NatsModule],
  controllers: [MoviesController],
  providers: [],
})
export class MoviesModule {}
