interface NotificationService {
    send(message: string): void;
}
class EmailNotification implements NotificationService {
    send(message: string): void {
        console.log(`Email Notification: ${message}`);
    }
}
class SMSNotification implements NotificationService {
    send(message: string): void {
        console.log(`SMS Notification: ${message}`);
    }
}
class PushNotification implements NotificationService {
    send(message: string): void {
        console.log(`Push Notification: ${message}`);
    }
}
const notifications: NotificationService[] = [
    new EmailNotification(),
    new SMSNotification(),
    new PushNotification()
];
notifications.forEach(notification => {
    notification.send("Hello Everyone");
});