import { FilmsRepository } from 'src/repository/films.repository';
import { Injectable } from '@nestjs/common';
import { Film } from './dto/films.dto';

@Injectable()
export class FilmsService {
  constructor(private filmsRepository: FilmsRepository) {}

  findAll(): Film[] {
    return this.filmsRepository.findAll();
  }

  findOne(id: string): Film | undefined {
    return this.filmsRepository.findOne(id);
  }
}
