import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { NATS_SERVICE } from '../config/service.js';
import { MailDto } from './dto/mail.dto.js';

@Controller('mails')
export class MailController {
  constructor(
    @Inject(NATS_SERVICE) private readonly client: ClientProxy,
  ) {}

  @Post('welcome')
  sendWelcome(@Body() mailDto: MailDto) {
    this.client.emit('send.welcome.mail', mailDto);
    return {
      ok: true,
      message: 'Welcome email event emitted',
    };
  }

  @Post('code')
  sendCode(@Body() mailDto: MailDto) {
    return this.client.send('send.code.mail', mailDto).pipe(
      catchError((error) => {
        throw new RpcException(error);
      }),
    );
  }
}
