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
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const notifications_service_1 = require("./notifications.service");
let NotificationsController = class NotificationsController {
    constructor(notificationsService) {
        this.notificationsService = notificationsService;
    }
    findAll(userId) {
        return this.notificationsService.findAll(userId);
    }
    getStats() {
        return this.notificationsService.getStats();
    }
    findUnread(userId) {
        return this.notificationsService.findUnread(userId);
    }
    markAsRead(id) {
        return this.notificationsService.markAsRead(id);
    }
    markAllAsRead(userId) {
        return this.notificationsService.markAllAsRead(userId);
    }
    async handleUserCreated(data) {
        console.log(`📨 [NOTIFICATION_SERVICE] USER_CREATED received`);
        await this.notificationsService.handleUserCreated(data);
        return { received: true, event: 'USER_CREATED' };
    }
    async handleUserUpdated(data) {
        console.log(`📨 [NOTIFICATION_SERVICE] USER_UPDATED received`);
        await this.notificationsService.handleUserUpdated(data);
        return { received: true, event: 'USER_UPDATED' };
    }
    async handleUserDeleted(data) {
        console.log(`📨 [NOTIFICATION_SERVICE] USER_DELETED received`);
        await this.notificationsService.handleUserDeleted(data);
        return { received: true, event: 'USER_DELETED' };
    }
    async handleOrderPlaced(data) {
        console.log(`📨 [NOTIFICATION_SERVICE] ORDER_PLACED received`);
        await this.notificationsService.handleOrderPlaced(data);
        return { received: true, event: 'ORDER_PLACED' };
    }
    async handleOrderStatusChanged(data) {
        console.log(`📨 [NOTIFICATION_SERVICE] ORDER_STATUS_CHANGED received`);
        await this.notificationsService.handleOrderStatusChanged(data);
        return { received: true, event: 'ORDER_STATUS_CHANGED' };
    }
};
exports.NotificationsController = NotificationsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NotificationsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NotificationsController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)('unread/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NotificationsController.prototype, "findUnread", null);
__decorate([
    (0, common_1.Put)(':id/read'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NotificationsController.prototype, "markAsRead", null);
__decorate([
    (0, common_1.Put)('read-all/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NotificationsController.prototype, "markAllAsRead", null);
__decorate([
    (0, microservices_1.MessagePattern)('USER_CREATED'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "handleUserCreated", null);
__decorate([
    (0, microservices_1.MessagePattern)('USER_UPDATED'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "handleUserUpdated", null);
__decorate([
    (0, microservices_1.MessagePattern)('USER_DELETED'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "handleUserDeleted", null);
__decorate([
    (0, microservices_1.MessagePattern)('ORDER_PLACED'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "handleOrderPlaced", null);
__decorate([
    (0, microservices_1.MessagePattern)('ORDER_STATUS_CHANGED'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "handleOrderStatusChanged", null);
exports.NotificationsController = NotificationsController = __decorate([
    (0, common_1.Controller)('notifications'),
    __metadata("design:paramtypes", [notifications_service_1.NotificationsService])
], NotificationsController);
//# sourceMappingURL=notifications.controller.js.map