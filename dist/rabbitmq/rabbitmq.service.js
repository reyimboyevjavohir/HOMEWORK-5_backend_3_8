"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var RabbitMQService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RabbitMQService = void 0;
const common_1 = require("@nestjs/common");
const amqp = require("amqplib");
let RabbitMQService = RabbitMQService_1 = class RabbitMQService {
    constructor() {
        this.logger = new common_1.Logger(RabbitMQService_1.name);
    }
    async onModuleInit() {
        await this.connect();
    }
    async onModuleDestroy() {
        await this.disconnect();
    }
    async connect() {
        try {
            const url = process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672';
            this.connection = await amqp.connect(url);
            this.channel = await this.connection.createChannel();
            this.logger.log('✅ RabbitMQ connected (Notification Service)');
        }
        catch (error) {
            this.logger.error('❌ RabbitMQ connection failed:', error.message);
        }
    }
    async publishToQueue(queue, message) {
        try {
            if (!this.channel)
                await this.connect();
            await this.channel.assertQueue(queue, { durable: true });
            const content = Buffer.from(JSON.stringify(message));
            this.channel.sendToQueue(queue, content, { persistent: true });
            this.logger.log(`📤 Published to [${queue}]: ${message.event}`);
            return true;
        }
        catch (error) {
            this.logger.error(`❌ Publish failed:`, error.message);
            return false;
        }
    }
    async disconnect() {
        try {
            await this.channel?.close();
            await this.connection?.close();
        }
        catch (error) {
            this.logger.error('Disconnect error:', error);
        }
    }
};
exports.RabbitMQService = RabbitMQService;
exports.RabbitMQService = RabbitMQService = RabbitMQService_1 = __decorate([
    (0, common_1.Injectable)()
], RabbitMQService);
//# sourceMappingURL=rabbitmq.service.js.map