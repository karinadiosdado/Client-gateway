import { Module } from '@nestjs/common';
import { MoviesModule } from './movies/movies.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { NatsModule } from './transports/nats.module.js';
import { AuthModule } from './auth/auth.module.js';
import { PaymentsModule } from './payments/payments.module.js';
import { MailController } from './mails/mail.controller.js';

@Module({
  imports: [
    AuthModule,
    MoviesModule,
    OrdersModule,
    PaymentsModule,
    NatsModule,
  ],
  controllers: [MailController],
  providers: [],
})
export class AppModule {}
