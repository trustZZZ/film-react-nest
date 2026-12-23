import { Injectable, NotFoundException } from '@nestjs/common';
import { FilmsRepository } from '../repository/films.repository';
import { FilmDto, FilmResponseDto, SessionDto } from './dto/films.dto';

@Injectable()
export class FilmsService {
  constructor(private filmsRepository: FilmsRepository) {}

  async findAll(): Promise<FilmResponseDto<FilmDto>> {
    const items = await this.filmsRepository.findAll();
    return { total: items.length, items };
  }

  async findSchedule(id: string): Promise<FilmResponseDto<SessionDto>> {
    const film = await this.filmsRepository.findOne(id);
    if (!film) throw new NotFoundException('Фильм не найден');
    const items = film.schedule ?? [];
    return { total: items.length, items };
  }

  reserveSeat(
    filmId: string,
    sessionId: string,
    place: string,
  ): Promise<boolean> {
    return this.filmsRepository.reserveSeat(filmId, sessionId, place);
  }

  releaseSeat(filmId: string, sessionId: string, place: string): Promise<void> {
    return this.filmsRepository.releaseSeat(filmId, sessionId, place);
  }
}
