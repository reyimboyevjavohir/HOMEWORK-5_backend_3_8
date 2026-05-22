"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var NotificationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const notification_schema_1 = require("./notification.schema");
let NotificationsService = NotificationsService_1 = class NotificationsService {
    constructor(notificationModel) {
        this.notificationModel = notificationModel;
        this.logger = new common_1.Logger(NotificationsService_1.name);
    }
    async createNotification(data) {
        const notification = new this.notificationModel({
            ...data,
            status: notification_schema_1.NotificationStatus.PENDING,
        });
        const saved = await notification.save();
        await this.simulateSend(saved);
        return saved;
    }
    async handleUserCreated(data) {
        this.logger.log(`📥 USER_CREATED event received for: ${data.email}`);
        await this.createNotification({
            userId: data.userId,
            title: 'Xush kelibsiz! 🎉',
            message: `Hurmatli ${data.name}, tizimga muvaffaqiyatli ro'yxatdan o'tdingiz!`,
            event: 'USER_CREATED',
            type: notification_schema_1.NotificationType.EMAIL,
            recipientEmail: data.email,
            metadata: { userId: data.userId, email: data.email },
        });
    }
    async handleUserUpdated(data) {
        this.logger.log(`📥 USER_UPDATED event:`, data);
        await this.createNotification({
            userId: data.userId,
            title: 'Profil yangilandi',
            message: 'Sizning profil ma\'lumotlaringiz muvaffaqiyatli yangilandi.',
            event: 'USER_UPDATED',
            type: notification_schema_1.NotificationType.IN_APP,
            metadata: data.changes,
        });
    }
    async handleOrderPlaced(data) {
        this.logger.log(`📥 ORDER_PLACED event: Order #${data.orderId}`);
        await this.createNotification({
            userId: data.customerId || 'unknown',
            title: `Buyurtma #${data.orderId} qabul qilindi ✅`,
            message: `Buyurtmangiz muvaffaqiyatli joylashtirildi. Umumiy summa: $${data.totalAmount}`,
            event: 'ORDER_PLACED',
            type: notification_schema_1.NotificationType.EMAIL,
            recipientEmail: data.customerEmail,
            metadata: {
                orderId: data.orderId,
                totalAmount: data.totalAmount,
                status: data.status,
            },
        });
    }
    async handleOrderStatusChanged(data) {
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
            type: notification_schema_1.NotificationType.PUSH,
            recipientEmail: data.customerEmail,
            metadata: data,
        });
    }
    async handleUserDeleted(data) {
        await this.createNotification({
            userId: data.userId,
            title: 'Hisobingiz o\'chirildi',
            message: 'Sizning hisobingiz tizimdan o\'chirildi.',
            event: 'USER_DELETED',
            type: notification_schema_1.NotificationType.EMAIL,
            metadata: data,
        });
    }
    async findAll(userId) {
        const filter = userId ? { userId } : {};
        return this.notificationModel
            .find(filter)
            .sort({ createdAt: -1 })
            .exec();
    }
    async findUnread(userId) {
        return this.notificationModel
            .find({ userId, isRead: false })
            .sort({ createdAt: -1 })
            .exec();
    }
    async markAsRead(id) {
        return this.notificationModel.findByIdAndUpdate(id, { isRead: true, status: notification_schema_1.NotificationStatus.READ }, { new: true });
    }
    async markAllAsRead(userId) {
        const result = await this.notificationModel.updateMany({ userId, isRead: false }, { isRead: true, status: notification_schema_1.NotificationStatus.READ });
        return { updated: result.modifiedCount };
    }
    async getStats() {
        const total = await this.notificationModel.countDocuments();
        const sent = await this.notificationModel.countDocuments({ status: notification_schema_1.NotificationStatus.SENT });
        const pending = await this.notificationModel.countDocuments({ status: notification_schema_1.NotificationStatus.PENDING });
        const failed = await this.notificationModel.countDocuments({ status: notification_schema_1.NotificationStatus.FAILED });
        const byEvent = await this.notificationModel.aggregate([
            { $group: { _id: '$event', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
        ]);
        return { total, sent, pending, failed, byEvent };
    }
    async simulateSend(notification) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        await this.notificationModel.findByIdAndUpdate(notification._id, {
            status: notification_schema_1.NotificationStatus.SENT,
            sentAt: new Date(),
        });
        this.logger.log(`📧 [${notification.type.toUpperCase()}] Sent: "${notification.title}" to userId: ${notification.userId}`);
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = NotificationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(notification_schema_1.Notification.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map