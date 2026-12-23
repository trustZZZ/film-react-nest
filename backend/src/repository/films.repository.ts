import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilmDto } from '../films/dto/films.dto';
import { FilmEntity } from '../films/schemas/film.schema';

@Injectable()
export class FilmsRepository {
  constructor(
    @InjectModel(FilmEntity.name)
    private readonly filmModel: Model<FilmEntity>,
  ) {}

  async findAll(): Promise<FilmDto[]> {
    const films = await this.filmModel.find().lean<FilmEntity[]>().exec();
    return films.map((film) => this.toFilmDto(film));
  }

  async findOne(id: string): Promise<FilmDto | null> {
    const film = await this.filmModel
      .findOne({ id })
      .lean<FilmEntity | null>()
      .exec();
    return film ? this.toFilmDto(film) : null;
  }

  async reserveSeat(
    filmId: string,
    sessionId: string,
    place: string,
  ): Promise<boolean> {
    const result = await this.filmModel
      .updateOne(
        {
          id: filmId,
          schedule: {
            $elemMatch: { id: sessionId, taken: { $ne: place } },
          },
        },
        { $addToSet: { 'schedule.$.taken': place } },
      )
      .exec();
    return result.modifiedCount === 1;
  }

  async releaseSeat(
    filmId: string,
    sessionId: string,
    place: string,
  ): Promise<void> {
    await this.filmModel
      .updateOne(
        { id: filmId, 'schedule.id': sessionId },
        { $pull: { 'schedule.$.taken': place } },
      )
      .exec();
  }

  private toFilmDto(film: FilmEntity): FilmDto {
    return {
      id: film.id,
      rating: film.rating,
      director: film.director,
      tags: film.tags,
      title: film.title,
      about: film.about,
      description: film.description,
      image: film.image,
      cover: film.cover,
      schedule: (film.schedule ?? []).map((session) => ({
        id: session.id,
        daytime: session.daytime,
        hall: String(session.hall),
        rows: session.rows,
        seats: session.seats,
        price: session.price,
        taken: [...(session.taken ?? [])],
      })),
    };
  }
}
