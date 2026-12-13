import { FilmsRepository } from '../repository/films.repository';
import { Injectable } from '@nestjs/common';
import { FilmDto, FilmResponseDto, SessionDto } from './dto/films.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class FilmsService {
  constructor(private filmsRepository: FilmsRepository) {}

  findAll(): FilmResponseDto<FilmDto> {
    const items = this.filmsRepository.findAll();
    return { total: items.length, items };
  }

  findSchedule(id: string): FilmResponseDto<SessionDto> {
    const film = this.filmsRepository.findOne(id);
    if (!film) throw new NotFoundException('Фильм не найден');
    const items = film.schedule ?? [];
    return { total: items.length, items };
  }
}
