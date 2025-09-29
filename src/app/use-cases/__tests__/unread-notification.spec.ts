import { randomUUID } from 'crypto';
import { InMemoryNotificationsRepository } from '@test/repositories/in-memory-notifications-repository';
import { Notification } from '@app/entities/notification';
import { makeNotification } from '@test/factories/notification-factory';
import { ReadNotification } from '../read-notification';
import { UnreadNotification } from '../unread-notification';

describe('Unread notification', () => {
    it('should be able to unread a notification', async () => {
        const notificationsRepository = new InMemoryNotificationsRepository();
        const unreadNotification = new UnreadNotification(
            notificationsRepository
        );

        const notification = makeNotification({
            readAt: new Date()
        });  

        await notificationsRepository.create(notification);

        await unreadNotification.execute({
            notificationId: notification.id
        });

        expect(notificationsRepository.notifications[0].readAt).toBeNull();
    });

    it('should not be able to unread a non existing notification', async () => {
        const notificationsRepository = new InMemoryNotificationsRepository();
        const unreadNotification = new UnreadNotification(
            notificationsRepository
        );

        expect(() => {
            return unreadNotification.execute({
                notificationId: randomUUID()
            });
        }).rejects.toThrow('Notification not found');
    });
});
