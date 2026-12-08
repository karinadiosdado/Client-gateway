import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Inject,
  ParseUUIDPipe,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CreateOrderDto, OrderPaginationDto } from './dto/index.js';
import { StatusDto } from './dto/status.dto.js';
import { NATS_SERVICE } from '../config/service.js';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { User } from '../auth/decorators/user.decorator.js';
import type { CurrentUser } from '../auth/interfaces/current-user.interface.js';

@UseGuards(AuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(NATS_SERVICE) private readonly client: ClientProxy,
  ) {}

  @Post()
  create(
    @Body() createOrderDto: CreateOrderDto,
    @User() user: CurrentUser,
  ) {
    return this.client
      .send('createOrder', {
        ...createOrderDto,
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

  @Get()
  findAll(
    @Query() orderPaginationDto: OrderPaginationDto,
    @User() user: CurrentUser,
  ) {
    return this.client
      .send('findAllOrders', {
        ...orderPaginationDto,
        userId: user.id,
      })
      .pipe(
        catchError((err) => {
          throw new RpcException(err);
        }),
      );
  }

  @Get('history')
  findHistory(@User() user: CurrentUser) {
    return this.client
      .send('findUserRentalHistory', { userId: user.id })
      .pipe(
        catchError((err) => {
          throw new RpcException(err);
        }),
      );
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    try {
      return await firstValueFrom(
        this.client.send('findOneOrder', { id }),
      );
    } catch (error) {
      throw new RpcException(error as object);
    }
  }

  @Patch(':id/cancel')
  cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @User() user: CurrentUser,
  ) {
    return this.client
      .send('cancelOrder', { id, userId: user.id })
      .pipe(
        catchError((err) => {
          throw new RpcException(err);
        }),
      );
  }

  @Patch(':id/status')
  changeStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() statusDto: StatusDto,
  ) {
    return this.client
      .send('changeOrderStatus', { id, status: statusDto.status })
      .pipe(
        catchError((err) => {
          throw new RpcException(err);
        }),
      );
  }
}
