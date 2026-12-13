import { Controller, Get, Param } from '@nestjs/common';
import { FilmsService } from './films.service';
import { Film } from './dto/films.dto';

@Controller('films')
export class FilmsController {
  constructor(private filmService: FilmsService) {}

  @Get()
  findAll(): Film[] {
    return this.filmService.findAll();
  }

  @Get(':id/schedule')
  findOneWithSchedule(@Param('id') id: string): Film {
    const film = this.filmService.findOne(id);

    if (!film) {
      throw new Error('Фильм не найден');
    }
    return film;
  }
}
