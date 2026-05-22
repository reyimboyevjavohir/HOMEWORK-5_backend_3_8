import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { NotificationsModule } from './notifications/notifications.module';
import { RabbitMQModule } from './rabbitmq/rabbitmq.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/notification_service_db',
      {
        connectionFactory: (connection) => {
          connection.on('connected', () => {
            console.log('✅ MongoDB (notification_service_db) connected!');
          });
          connection.on('error', (err) => {
            console.error('❌ MongoDB error:', err);
          });
          return connection;
        },
      },
    ),

    NotificationsModule,
    RabbitMQModule,
  ],
})
export class AppModule {}
