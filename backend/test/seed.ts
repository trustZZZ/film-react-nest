import * as dotenv from 'dotenv';
import { readFileSync } from 'fs';
import { join } from 'path';
import * as mongoose from 'mongoose';
import { FilmEntity, FilmSchema } from '../src/films/schemas/film.schema';

dotenv.config();

interface SessionSeed {
    id: string;
    daytime: string;
    hall: number | string;
    rows: number;
    seats: number;
    price: number;
    taken: string[];
}

type FilmSeed = Omit<FilmEntity, 'schedule'> & {
    schedule: SessionSeed[];
};

async function seed(): Promise<void> {
    const uri = process.env.DATABASE_URL || 'mongodb://localhost:27017/prac';
    const stubPath = join(__dirname, 'mongodb_initial_stub.json');
    const films = JSON.parse(readFileSync(stubPath, 'utf-8')) as FilmSeed[];

    await mongoose.connect(uri);

    try {
        const FilmModel = mongoose.model<FilmEntity>('FilmEntity', FilmSchema);
        await FilmModel.deleteMany({});
        const inserted = await FilmModel.insertMany(
            films.map((film) => ({
                ...film,
                schedule: film.schedule.map((session) => ({
                    ...session,
                    hall: String(session.hall),
                    taken: [...session.taken],
                })),
            })),
        );
        console.log(`База данных заполнена: фильмов — ${inserted.length}`);
    } finally {
        await mongoose.disconnect();
    }
}

seed().catch((error) => {
    console.error('Не удалось наполнить базу данных:', error);
    process.exitCode = 1;
});
