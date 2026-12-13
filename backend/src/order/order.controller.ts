import { Controller, Post, Body } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto, OrderResponseDto } from './dto/order.dto';

@Controller()
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post('order')
  createOrder(@Body() dto: CreateOrderDto): OrderResponseDto {
    return this.orderService.createOrder(dto);
  }
}
