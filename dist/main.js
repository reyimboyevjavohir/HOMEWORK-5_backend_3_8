"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const microservices_1 = require("@nestjs/microservices");
const common_1 = require("@nestjs/common");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672'],
            queue: process.env.RABBITMQ_QUEUE || 'notification_queue',
            queueOptions: {
                durable: true,
            },
        },
    });
    app.useGlobalPipes(new common_1.ValidationPipe({ transform: true }));
    app.enableCors();
    await app.startAllMicroservices();
    await app.listen(process.env.PORT || 3003);
    console.log(`🚀 NOTIFICATION SERVICE (MongoDB) running on: http://localhost:${process.env.PORT || 3003}`);
    console.log(`📨 RabbitMQ queue: ${process.env.RABBITMQ_QUEUE || 'notification_queue'} listening...`);
}
bootstrap();
//# sourceMappingURL=main.js.map