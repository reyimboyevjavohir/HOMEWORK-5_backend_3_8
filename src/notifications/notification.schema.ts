import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type NotificationDocument = Notification & Document;

export enum NotificationType {
  EMAIL = 'email',
  SMS = 'sms',
  PUSH = 'push',
  IN_APP = 'in_app',
}

export enum NotificationStatus {
  PENDING = 'pending',
  SENT = 'sent',
  FAILED = 'failed',
  READ = 'read',
}

@Schema({ timestamps: true })
export class Notification {
  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  message: string;

  @Prop({ required: true })
  event: string; // USER_CREATED, ORDER_PLACED, etc.

  @Prop({
    type: String,
    enum: NotificationType,
    default: NotificationType.IN_APP,
  })
  type: NotificationType;

  @Prop({
    type: String,
    enum: NotificationStatus,
    default: NotificationStatus.PENDING,
  })
  status: NotificationStatus;

  @Prop({ default: false })
  isRead: boolean;

  @Prop({ type: Object })
  metadata: Record<string, any>; // Qo'shimcha ma'lumotlar

  @Prop({ nullable: true })
  recipientEmail: string;

  @Prop({ nullable: true })
  sentAt: Date;
}

export const NotificationSchema = SchemaFactory.createForClass(Notification);
