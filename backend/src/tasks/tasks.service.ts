import {
    Injectable,
    NotFoundException,
    InternalServerErrorException,
    BadRequestException
} from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class TasksService {
    constructor(private readonly prisma: PrismaService) { }

    async getAllTasks() {
        try {
            return await this.prisma.task.findMany({
                include: {
                    notes: {
                        take: 5,
                        orderBy: { createdAt: 'desc' }
                    }
                },
                orderBy: { createdAt: 'desc' },
            });
        } catch (error) {
            throw new InternalServerErrorException('Не вдалося отримати список задач');
        }
    }

    async createTask(data: { title: string }) {
        if (!data.title || data.title.trim().length === 0) {
            throw new BadRequestException('Назва задачі не може бути порожньою');
        }

        const normalizedTitle = this.capitalizeFirstWord(data.title);
        const isImportant = normalizedTitle.endsWith('!');

        try {
            return await this.prisma.task.create({
                data: {
                    title: normalizedTitle,
                    isImportant,
                },
            });
        } catch (error) {
            throw new InternalServerErrorException('Помилка при створенні задачі');
        }
    }

    async getTaskById(id: string) {
        if (id.length < 10) throw new BadRequestException('Невірний формат ID');

        const task = await this.prisma.task.findUnique({
            where: { id },
            include: { notes: true },
        });

        if (!task) {
            throw new NotFoundException(`Задачу з ID ${id} не знайдено`);
        }

        return task;
    }

    async addNoteToTask(taskId: string, text: string) {
        if (!text) throw new BadRequestException("Текст нотатки обов'язковий");

        await this.getTaskById(taskId);

        try {
            await this.prisma.note.create({
                data: {
                    text: this.capitalizeFirstWord(text),
                    taskId,
                },
            });

            return await this.getTaskById(taskId);
        } catch (error) {
            throw new InternalServerErrorException('Не вдалося зберегти нотатку');
        }
    }

    private capitalizeFirstWord(value: string): string {
        const trimmed = value.trim();
        if (!trimmed) return trimmed;

        const [first, ...rest] = trimmed.split(' ');
        const firstCapitalized = first.charAt(0).toUpperCase() + first.slice(1);
        return [firstCapitalized, ...rest].join(' ');
    }
}
