import {
  Controller,
  Get,
  Put,
  Param,
  Query,
} from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  // ===== HTTP REST Endpoints =====

  @Get()
  findAll(@Query('userId') userId?: string) {
    return this.notificationsService.findAll(userId);
  }

  @Get('stats')
  getStats() {
    return this.notificationsService.getStats();
  }

  @Get('unread/:userId')
  findUnread(@Param('userId') userId: string) {
    return this.notificationsService.findUnread(userId);
  }

  @Put(':id/read')
  markAsRead(@Param('id') id: string) {
    return this.notificationsService.markAsRead(id);
  }

  @Put('read-all/:userId')
  markAllAsRead(@Param('userId') userId: string) {
    return this.notificationsService.markAllAsRead(userId);
  }

  // ===== RabbitMQ Message Handlers =====
  // Bu service FAQAT qabul qiladi - User va Order servicelardan xabar oladi

  @MessagePattern('USER_CREATED')
  async handleUserCreated(@Payload() data: any) {
    console.log(`📨 [NOTIFICATION_SERVICE] USER_CREATED received`);
    await this.notificationsService.handleUserCreated(data);
    return { received: true, event: 'USER_CREATED' };
  }

  @MessagePattern('USER_UPDATED')
  async handleUserUpdated(@Payload() data: any) {
    console.log(`📨 [NOTIFICATION_SERVICE] USER_UPDATED received`);
    await this.notificationsService.handleUserUpdated(data);
    return { received: true, event: 'USER_UPDATED' };
  }

  @MessagePattern('USER_DELETED')
  async handleUserDeleted(@Payload() data: any) {
    console.log(`📨 [NOTIFICATION_SERVICE] USER_DELETED received`);
    await this.notificationsService.handleUserDeleted(data);
    return { received: true, event: 'USER_DELETED' };
  }

  @MessagePattern('ORDER_PLACED')
  async handleOrderPlaced(@Payload() data: any) {
    console.log(`📨 [NOTIFICATION_SERVICE] ORDER_PLACED received`);
    await this.notificationsService.handleOrderPlaced(data);
    return { received: true, event: 'ORDER_PLACED' };
  }

  @MessagePattern('ORDER_STATUS_CHANGED')
  async handleOrderStatusChanged(@Payload() data: any) {
    console.log(`📨 [NOTIFICATION_SERVICE] ORDER_STATUS_CHANGED received`);
    await this.notificationsService.handleOrderStatusChanged(data);
    return { received: true, event: 'ORDER_STATUS_CHANGED' };
  }
}
