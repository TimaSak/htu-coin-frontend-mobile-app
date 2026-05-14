export interface Notification {
    id: string;
    title: string;
    message: string;
    time: string;
    isRead: boolean;
    type: 'vote' | 'access' | 'merit' | 'system';
}

// In-memory mock database representing professional corporate notifications
let mockNotifications: Notification[] = [
    {
        id: '1',
        title: 'Committee Vote Open',
        message: 'The HTU Academic Council representative election for 2026 is now open. Submit your staff vote.',
        time: '15m ago',
        isRead: false,
        type: 'vote'
    },
    {
        id: '2',
        title: 'Secure Access Granted',
        message: 'You unlocked Server Room Level 2 via smart-card authorization.',
        time: '1h ago',
        isRead: false,
        type: 'access'
    },
    {
        id: '3',
        title: 'Credential Issued',
        message: 'Your official "HTU Senior Instructor" digital merit badge has been signed and added to your secure wallet.',
        time: '1d ago',
        isRead: true,
        type: 'merit'
    },
    {
        id: '4',
        title: 'Payroll Maintenance Notice',
        message: 'The employee portal and HR finance ledger will undergo scheduled mainnet maintenance this Friday at 11:00 PM.',
        time: '3d ago',
        isRead: true,
        type: 'system'
    }
];

export const NotificationService = {
    // Get all employee notifications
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