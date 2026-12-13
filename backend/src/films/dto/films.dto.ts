export interface Film {
  id: string; // UUID, например: 'd290f1ee-6c54-4b01-90e6-d701748f0851'
  rating?: number; // например: 2.9
  director?: string; // например: 'Итан Райт'
  tags?: string[]; // например: ['Документальный']
  title: string; // например: 'Архитекторы общества'
  about?: string;
  description?: string;
  image?: string; // например: '/images/bg1s.jpg'
  cover?: string; // например: '/images/bg1c.jpg'
  schedule?: Session[]; // расписание сеансов
}

export interface Session {
  sessionId: string;
  time: string; // формат 'HH:MM'
  hall: string;
}
