import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Notification,
  NotificationDocument,
  NotificationType,
  NotificationStatus,
} from './notification.schema';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    @InjectModel(Notification.name)
    private notificationModel: Model<NotificationDocument>,
  ) {}

  // Notification yaratish va saqlash
  async createNotification(data: {
    userId: string;
    title: string;
    message: string;
    event: string;
    type?: NotificationType;
    recipientEmail?: string;
    metadata?: Record<string, any>;
  }): Promise<Notification> {
    const notification = new this.notificationModel({
      ...data,
      status: NotificationStatus.PENDING,
    });

    const saved = await notification.save();

    // Real loyihada bu yerda email/SMS yuborish bo'ladi
    await this.simulateSend(saved);

    return saved;
  }

  // USER_CREATED eventi
  async handleUserCreated(data: any): Promise<void> {
    this.logger.log(`📥 USER_CREATED event received for: ${data.email}`);

    await this.createNotification({
      userId: data.userId,
      title: 'Xush kelibsiz! 🎉',
      message: `Hurmatli ${data.name}, tizimga muvaffaqiyatli ro'yxatdan o'tdingiz!`,
      event: 'USER_CREATED',
      type: NotificationType.EMAIL,
      recipientEmail: data.email,
      metadata: { userId: data.userId, email: data.email },
    });
  }

  // USER_UPDATED eventi
  async handleUserUpdated(data: any): Promise<void> {
    this.logger.log(`📥 USER_UPDATED event:`, data);

    await this.createNotification({
      userId: data.userId,
      title: 'Profil yangilandi',
      message: 'Sizning profil ma\'lumotlaringiz muvaffaqiyatli yangilandi.',
      event: 'USER_UPDATED',
      type: NotificationType.IN_APP,
      metadata: data.changes,
    });
  }

  // ORDER_PLACED eventi
  async handleOrderPlaced(data: any): Promise<void> {
    this.logger.log(`📥 ORDER_PLACED event: Order #${data.orderId}`);

    await this.createNotification({
      userId: data.customerId || 'unknown',
      title: `Buyurtma #${data.orderId} qabul qilindi ✅`,
      message: `Buyurtmangiz muvaffaqiyatli joylashtirildi. Umumiy summa: $${data.totalAmount}`,
      event: 'ORDER_PLACED',
      type: NotificationType.EMAIL,
      recipientEmail: data.customerEmail,
      metadata: {
        orderId: data.orderId,
        totalAmount: data.totalAmount,
        status: data.status,
      },
    });
  }

  // ORDER_STATUS_CHANGED eventi
  async handleOrderStatusChanged(data: any): Promise<void> {
    this.logger.log(`📥 ORDER_STATUS_CHANGED: #${data.orderId} → ${data.newStatus}`);

    const statusMessages = {
      confirmed: 'Buyurtmangiz tasdiqlandi 👍',
      processing: 'Buyurtmangiz tayyorlanmoqda 🔧',
      shipped: 'Buyurtmangiz yo\'lda 🚚',
      delivered: 'Buyurtmangiz yetkazildi 🎁',
      cancelled: 'Buyurtmangiz bekor qilindi ❌',
    };

    await this.createNotification({
      userId: data.userId || 'unknown',
      title: `Buyurtma #${data.orderId} holati o'zgardi`,
      message: statusMessages[data.newStatus] || `Status: ${data.newStatus}`,
      event: 'ORDER_STATUS_CHANGED',
      type: NotificationType.PUSH,
      recipientEmail: data.customerEmail,
      metadata: data,
    });
  }

  // USER_DELETED eventi
  async handleUserDeleted(data: any): Promise<void> {
    await this.createNotification({
      userId: data.userId,
      title: 'Hisobingiz o\'chirildi',
      message: 'Sizning hisobingiz tizimdan o\'chirildi.',
      event: 'USER_DELETED',
      type: NotificationType.EMAIL,
      metadata: data,
    });
  }

  // Barcha notificationlarni olish
  async findAll(userId?: string): Promise<Notification[]> {
    const filter = userId ? { userId } : {};
    return this.notificationModel
      .find(filter)
      .sort({ createdAt: -1 })
      .exec();
  }

  // O'qilmagan notificationlar
  async findUnread(userId: string): Promise<Notification[]> {
    return this.notificationModel
      .find({ userId, isRead: false })
      .sort({ createdAt: -1 })
      .exec();
  }

  // O'qilgan deb belgilash
  async markAsRead(id: string): Promise<Notification> {
    return this.notificationModel.findByIdAndUpdate(
      id,
      { isRead: true, status: NotificationStatus.READ },
      { new: true },
    );
  }

  // Barcha o'qilgan deb belgilash
  async markAllAsRead(userId: string): Promise<{ updated: number }> {
    const result = await this.notificationModel.updateMany(
      { userId, isRead: false },
      { isRead: true, status: NotificationStatus.READ },
    );
    return { updated: result.modifiedCount };
  }

  // Statistika
  async getStats(): Promise<any> {
    const total = await this.notificationModel.countDocuments();
    const sent = await this.notificationModel.countDocuments({ status: NotificationStatus.SENT });
    const pending = await this.notificationModel.countDocuments({ status: NotificationStatus.PENDING });
    const failed = await this.notificationModel.countDocuments({ status: NotificationStatus.FAILED });

    const byEvent = await this.notificationModel.aggregate([
      { $group: { _id: '$event', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    return { total, sent, pending, failed, byEvent };
  }

  // Email/SMS simulation (real da nodemailer ishlatiladi)
  private async simulateSend(notification: any): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 100)); // simulate delay

    await this.notificationModel.findByIdAndUpdate(notification._id, {
      status: NotificationStatus.SENT,
      sentAt: new Date(),
    });

    this.logger.log(
      `📧 [${notification.type.toUpperCase()}] Sent: "${notification.title}" to userId: ${notification.userId}`,
    );
  }
}
