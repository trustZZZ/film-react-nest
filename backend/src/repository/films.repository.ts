import { Injectable } from '@nestjs/common';
import { readFileSync } from 'fs';
import { join } from 'path';
import { FilmDto, SessionDto } from '../films/dto/films.dto';

type SessionSeed = Omit<SessionDto, 'hall'> & {
  hall: number | string;
};

type FilmSeed = Omit<FilmDto, 'schedule'> & {
  schedule: SessionSeed[];
};

const filmSeeds = JSON.parse(
  readFileSync(
    join(__dirname, '..', '..', 'test', 'mongodb_initial_stub.json'),
    'utf-8',
  ),
) as FilmSeed[];

@Injectable()
export class FilmsRepository {
  private readonly films: FilmDto[] = filmSeeds.map((film) => ({
    ...film,
    schedule: film.schedule.map((session) => ({
      ...session,
      hall: String(session.hall),
      taken: [...session.taken],
    })),
  }));

  findAll(): FilmDto[] {
    return this.films;
  }

  findOne(id: string): FilmDto | undefined {
    return this.films.find((film) => film.id === id);
  }
}
