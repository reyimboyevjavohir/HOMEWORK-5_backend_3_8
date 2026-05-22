import { Model } from 'mongoose';
import { Notification, NotificationDocument, NotificationType } from './notification.schema';
export declare class NotificationsService {
    private notificationModel;
    private readonly logger;
    constructor(notificationModel: Model<NotificationDocument>);
    createNotification(data: {
        userId: string;
        title: string;
        message: string;
        event: string;
        type?: NotificationType;
        recipientEmail?: string;
        metadata?: Record<string, any>;
    }): Promise<Notification>;
    handleUserCreated(data: any): Promise<void>;
    handleUserUpdated(data: any): Promise<void>;
    handleOrderPlaced(data: any): Promise<void>;
    handleOrderStatusChanged(data: any): Promise<void>;
    handleUserDeleted(data: any): Promise<void>;
    findAll(userId?: string): Promise<Notification[]>;
    findUnread(userId: string): Promise<Notification[]>;
    markAsRead(id: string): Promise<Notification>;
    markAllAsRead(userId: string): Promise<{
        updated: number;
    }>;
    getStats(): Promise<any>;
    private simulateSend;
}
