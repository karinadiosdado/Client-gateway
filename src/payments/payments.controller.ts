import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { NATS_SERVICE } from '../config/service.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { User } from '../auth/decorators/user.decorator.js';
import type { CurrentUser } from '../auth/interfaces/current-user.interface.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { ConfirmSessionDto, RegisterPaymentDto } from './dto/payments.dto.js';

@UseGuards(AuthGuard)
@Controller('payments')
export class PaymentsController {
  constructor(
    @Inject(NATS_SERVICE) private readonly client: ClientProxy,
  ) {}

  @Get()
  findAll(
    @Query() paginationDto: PaginationDto,
    @User() user: CurrentUser,
  ) {
    return this.client
      .send('findAllPayments', {
        ...paginationDto,
        userId: user.id,
      })
      .pipe(
        catchError((err) => {
          throw new RpcException(err);
        }),
      );
  }

  @Get('order/:orderId')
  findByOrder(@Param('orderId', ParseUUIDPipe) orderId: string) {
    return this.client.send('findPaymentByOrder', { orderId }).pipe(
      catchError((err) => {
        throw new RpcException(err);
      }),
    );
  }

  @Post()
  registerPayment(
    @Body() registerPaymentDto: RegisterPaymentDto,
    @User() user: CurrentUser,
  ) {
    return this.client
      .send('registerPayment', {
        ...registerPaymentDto,
        userId: user.id,
        userEmail: user.email,
        userName: user.name,
      })
      .pipe(
        catchError((err) => {
          throw new RpcException(err);
        }),
      );
  }

  @Post('confirm-session')
  confirmSession(@Body() dto: ConfirmSessionDto) {
    return this.client
      .send('confirm.payment.session', { sessionId: dto.sessionId })
      .pipe(
        catchError((err) => {
          throw new RpcException(err);
        }),
      );
  }
}
