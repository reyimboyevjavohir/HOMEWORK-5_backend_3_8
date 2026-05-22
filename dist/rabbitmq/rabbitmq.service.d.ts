import { OnModuleInit, OnModuleDestroy } from '@nestjs/common';
export declare class RabbitMQService implements OnModuleInit, OnModuleDestroy {
    private connection;
    private channel;
    private readonly logger;
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
    private connect;
    publishToQueue(queue: string, message: any): Promise<boolean>;
    private disconnect;
}
