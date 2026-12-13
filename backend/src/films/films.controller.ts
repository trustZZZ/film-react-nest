import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { FilmsService } from './films.service';

@Controller('films')
export class FilmsController {
  constructor(private filmService: FilmsService) {}

  @Get()
  findAll() {
    const films = this.filmService.findAll();
    if (films.total === 0) {
      throw new NotFoundException('Фильмов нет в БД');
    }
    return films;
  }

  @Get(':id/schedule')
  findOneWithSchedule(@Param('id') id: string) {
    return this.filmService.findSchedule(id);
  }
}
