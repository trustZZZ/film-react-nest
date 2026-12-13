export class CreateOrderDto {
  filmId: string;
  sessionId: string;
  seat: string; // например, "5:12" (ряд:место)
}

export class OrderResponseDto {
  filmId: string;
  sessionId: string;
  seat: string;
  status: 'confirmed' | 'error';
  message?: string;
}
