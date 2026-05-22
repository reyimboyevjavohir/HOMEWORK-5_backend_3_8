import { NotificationsService } from './notifications.service';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    findAll(userId?: string): Promise<import("./notification.schema").Notification[]>;
    getStats(): Promise<any>;
    findUnread(userId: string): Promise<import("./notification.schema").Notification[]>;
    markAsRead(id: string): Promise<import("./notification.schema").Notification>;
    markAllAsRead(userId: string): Promise<{
        updated: number;
    }>;
    handleUserCreated(data: any): Promise<{
        received: boolean;
        event: string;
    }>;
    handleUserUpdated(data: any): Promise<{
        received: boolean;
        event: string;
    }>;
    handleUserDeleted(data: any): Promise<{
        received: boolean;
        event: string;
    }>;
    handleOrderPlaced(data: any): Promise<{
        received: boolean;
        event: string;
    }>;
    handleOrderStatusChanged(data: any): Promise<{
        received: boolean;
        event: string;
    }>;
}
