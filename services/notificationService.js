const Notification = require('../model/notification');


class NotificationService {
    static async createNotification(title, message) {

        try {
            const notification = new Notification({ title, message });
            await notification.save();
            return notification;
        } catch (error) {
            throw new Error('Error creating notification');
        }

    }

    static async getAllNotifications() {
        try{
            const notification = await Notification.find();
            return notification;
        } catch (error) {
            throw new Error('Error fetching notifications');
        }
    }

    static async deleteNotification(id) {
        try {
            const notification = await Notification.findById(id);
            if (!notification) {
                throw new Error('Notification not found');
            }
            
            await Notification.findByIdAndDelete(id);
            return { message: 'Notification deleted successfully' };
        } catch (error) {
            throw error;
        }
    }
}
module.exports= NotificationService;