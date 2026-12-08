import { Catch, ArgumentsHost, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class RpcCustomExceptionFilter implements ExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const rpcError = exception.getError();

    if (
      typeof rpcError === 'object' &&
      rpcError !== null &&
      'status' in rpcError &&
      'message' in rpcError
    ) {
      const status =
        typeof (rpcError as any).status === 'number'
          ? (rpcError as any).status
          : HttpStatus.BAD_REQUEST;
      return response.status(status).json(rpcError);
    }

    const message =
      rpcError instanceof Error
        ? rpcError.message
        : typeof rpcError === 'object' && rpcError !== null
          ? (rpcError as any).message || JSON.stringify(rpcError)
          : rpcError;

    response.status(HttpStatus.BAD_REQUEST).json({
      status: HttpStatus.BAD_REQUEST,
      message: message || 'Unexpected error',
    });
  }
}
