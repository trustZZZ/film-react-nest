import { Injectable } from '@nestjs/common';
import { CreateOrderDto, OrderResponseDto } from './dto/order.dto';
import { FilmsService } from '../films/films.service'; // чтобы проверить существование фильма/сеанса

@Injectable()
export class OrderService {
  private bookedSeats = new Set<string>();

  constructor(private filmsService: FilmsService) {}

  createOrder(dto: CreateOrderDto): OrderResponseDto {
    const film = this.filmsService.findOne(dto.filmId);
    if (!film) {
      return {
        filmId: dto.filmId,
        sessionId: dto.sessionId,
        seat: dto.seat,
        status: 'error',
        message: 'Фильм не найден',
      };
    }

    const sessionExists = film.schedule?.some(
      (s) => s.sessionId === dto.sessionId,
    );
    if (!sessionExists) {
      return {
        filmId: dto.filmId,
        sessionId: dto.sessionId,
        seat: dto.seat,
        status: 'error',
        message: 'Сеанс не найден',
      };
    }

    const key = `${dto.filmId}:${dto.sessionId}:${dto.seat}`;

    if (this.bookedSeats.has(key)) {
      return {
        filmId: dto.filmId,
        sessionId: dto.sessionId,
        seat: dto.seat,
        status: 'error',
        message: 'Место уже занято',
      };
    }

    // Бронируем место
    this.bookedSeats.add(key);

    return {
      filmId: dto.filmId,
      sessionId: dto.sessionId,
      seat: dto.seat,
      status: 'confirmed',
      message: 'Бронь успешно оформлена',
    };
  }
}
