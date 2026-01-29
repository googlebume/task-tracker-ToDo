import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import { config } from 'dotenv';
import { resolve } from 'path';

config({ path: resolve(__dirname, '../../.env') });

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    constructor() {
        const databaseUrl = process.env.DATABASE_URL || 'file:./dev.db';
        
        const adapter = new PrismaLibSql({
            url: databaseUrl,
        });
        
        super({
            adapter: adapter as any,
            log: process.env.NODE_ENV === 'development' 
                ? ['query', 'info', 'warn', 'error'] 
                : ['error'],
            errorFormat: 'pretty',
        });
    }

    async onModuleInit(): Promise<void> {
        await this.$connect();
    }

    async onModuleDestroy(): Promise<void> {
        await this.$disconnect();
    }
}
