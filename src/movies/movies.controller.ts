import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Inject,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { NATS_SERVICE } from '../config/service.js';
import {
  CreateMovieDto,
  MoviePaginationDto,
  UpdateMovieDto,
} from './dto/index.js';

@Controller('movies')
export class MoviesController {
  constructor(@Inject(NATS_SERVICE) private readonly client: ClientProxy) {}

  @Post()
  create(@Body() createMovieDto: CreateMovieDto) {
    return this.client.send({ cmd: 'createMovie' }, createMovieDto).pipe(
      catchError((err) => {
        throw new RpcException(err);
      }),
    );
  }

  @Get()
  findAll(@Query() paginationDto: MoviePaginationDto) {
    return this.client.send({ cmd: 'findAllMovies' }, paginationDto).pipe(
      catchError((err) => {
        throw new RpcException(err);
      }),
    );
  }

  @Get(':id/rental-price')
  getRentalPrice(
    @Param('id', ParseIntPipe) id: number,
    @Query('days') days?: string,
  ) {
    const rentalDays = days ? Number(days) : 1;
    return this.client
      .send({ cmd: 'getMovieRentalPrice' }, { id, rentalDays })
      .pipe(
        catchError((err) => {
          throw new RpcException(err);
        }),
      );
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.client.send({ cmd: 'findOneMovie' }, { id }).pipe(
      catchError((err) => {
        throw new RpcException(err);
      }),
    );
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMovieDto: UpdateMovieDto,
  ) {
    return this.client
      .send({ cmd: 'updateMovie' }, { id, ...updateMovieDto })
      .pipe(
        catchError((err) => {
          throw new RpcException(err);
        }),
      );
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.client.send({ cmd: 'deleteMovie' }, { id }).pipe(
      catchError((err) => {
        throw new RpcException(err);
      }),
    );
  }
}
