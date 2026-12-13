import { Film } from 'src/films/dto/films.dto';

export class FilmsRepository {
  private films: Film[] = [
    {
      id: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
      title: 'Архитекторы общества',
      rating: 2.9,
      director: 'Итан Райт',
      tags: ['Документальный'],
      about:
        'Документальный фильм, исследующий влияние искусственного интеллекта на общество…',
      description:
        'Документальный фильм Итана Райта исследует влияние технологий на современное общество…',
      image: '/images/bg1s.jpg',
      cover: '/images/bg1c.jpg',
      schedule: [
        { sessionId: '101', time: '12:00', hall: 'Зал 1' },
        { sessionId: '102', time: '16:30', hall: 'Зал 2' },
      ],
    },
    // добавьте ещё фильмы по аналогии
  ];

  findAll(): Film[] {
    return this.films;
  }

  findOne(id: string): Film | undefined {
    return this.films.find((film) => film.id === id);
  }
}
