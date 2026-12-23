import { randomUUID } from 'crypto';
import { BadRequestException, Injectable } from '@nestjs/common';
import { SessionDto } from '../films/dto/films.dto';
import { FilmsService } from '../films/films.service';
import { CreateOrderDto, OrderResponseDto, TicketDto } from './dto/order.dto';

interface PendingTicket {
  ticket: TicketDto;
  session: SessionDto;
  place: string;
}

@Injectable()
export class OrderService {
  constructor(private readonly filmsService: FilmsService) {}

  async createOrder(dto: CreateOrderDto): Promise<OrderResponseDto> {
    if (!Array.isArray(dto?.tickets) || dto.tickets.length === 0) {
      throw new BadRequestException(
        'Заказ должен содержать хотя бы один билет',
      );
    }

    const pendingTickets: PendingTicket[] = [];
    const requestedPlaces = new Set<string>();

    for (const ticket of dto.tickets) {
      if (
        !ticket ||
        typeof ticket.film !== 'string' ||
        typeof ticket.session !== 'string' ||
        !Number.isInteger(ticket.row) ||
        !Number.isInteger(ticket.seat)
      ) {
        throw new BadRequestException('Некорректные данные билета');
      }

      const schedule = await this.filmsService.findSchedule(ticket.film);
      const session = schedule.items.find((item) => item.id === ticket.session);

      if (!session) {
        throw new BadRequestException('Сеанс не найден');
      }

      if (
        ticket.row < 1 ||
        ticket.row > session.rows ||
        ticket.seat < 1 ||
        ticket.seat > session.seats
      ) {
        throw new BadRequestException('Место находится вне зала');
      }

      const place = `${ticket.row}:${ticket.seat}`;
      const requestKey = `${ticket.film}:${ticket.session}:${place}`;

      if (session.taken?.includes(place) || requestedPlaces.has(requestKey)) {
        throw new BadRequestException('Место уже занято');
      }

      requestedPlaces.add(requestKey);
      pendingTickets.push({ ticket, session, place });
    }

    const reserved: PendingTicket[] = [];

    try {
      for (const pendingTicket of pendingTickets) {
        const { ticket, place } = pendingTicket;
        const reservedSeat = await this.filmsService.reserveSeat(
          ticket.film,
          ticket.session,
          place,
        );

        if (!reservedSeat) {
          throw new BadRequestException('Место уже занято');
        }

        reserved.push(pendingTicket);
      }
    } catch (error) {
      await Promise.all(
        reserved.map(({ ticket, place }) =>
          this.filmsService.releaseSeat(ticket.film, ticket.session, place),
        ),
      );
      throw error;
    }

    const items = pendingTickets.map(({ ticket, session }) => ({
      id: randomUUID(),
      film: ticket.film,
      session: ticket.session,
      daytime: session.daytime,
      row: ticket.row,
      seat: ticket.seat,
      price: session.price,
    }));

    return { total: items.length, items };
  }
}
