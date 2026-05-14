// src/services/student/NotificationService.ts

export interface Notification {
    id: string;
    title: string;
    message: string;
    time: string;
    isRead: boolean;
    type: 'vote' | 'access' | 'merit' | 'system';
}

// In-memory mock database to persist changes while the app is running
let mockNotifications: Notification[] = [
    {
        id: '1',
        title: 'New Vote Available',
        message: 'Student Representative Election 2026 is now open. Cast your vote with your 1.5x weight.',
        time: '10m ago',
        isRead: false,
        type: 'vote'
    },
    {
        id: '2',
        title: 'Facility Access Granted',
        message: 'You accessed the Library via turnstile 3.',
        time: '2h ago',
        isRead: true,
        type: 'access'
    },
    {
        id: '3',
        title: 'New Merit Earned!',
        message: '100 Hours Community Service badge has been minted to your wallet.',
        time: '1d ago',
        isRead: true,
        type: 'merit'
    },
    {
        id: '4',
        title: 'System Update',
        message: 'HTU Coin infrastructure will undergo scheduled maintenance this Saturday.',
        time: '2d ago',
        isRead: true,
        type: 'system'
    }
];

export const NotificationService = {
    // Get all notifications
    getNotifications: async (): Promise<Notification[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([...mockNotifications]);
            }, 600); // 600ms network round-trip simulation
        });
    },

    // Mark a single notification as read
    markAsRead: async (id: string): Promise<boolean> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                mockNotifications = mockNotifications.map(notif =>
                    notif.id === id ? { ...notif, isRead: true } : notif
                );
                resolve(true);
            }, 200);
        });
    },

    // Delete a notification from the backend database
    deleteNotification: async (id: string): Promise<boolean> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                mockNotifications = mockNotifications.filter(notif => notif.id !== id);
                resolve(true);
            }, 200);
        });
    }
};