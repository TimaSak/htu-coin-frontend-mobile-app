export const HomeTabService = {
    // We use async/await to simulate a real network request
    getEmployeeHomeData: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    user: {
                        title: 'Dr.',
                        firstName: 'Khalil',
                        fullName: 'Ahmad Al-Hassan',
                        subtitle: 'Faculty of IT',
                        position: 'Senior Lecturer',
                        avatarUrl: 'https://ui-avatars.com/api/?name=Ahmad+Al-Hassan&background=E31B23&color=fff&size=200',
                    },
                    identity: {
                        employeeId: 'EM50123',
                        did: 'did:polygon:0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
                        qrPayload: 'htu-verify://employee/2021050123?token=abc123xyz',
                    },
                    recentActivity: [
                        {
                            id: '1',
                            icon: 'door',
                            color: '#E31B23',
                            text: 'Faculty Office 304: Accessed',
                            time: '1h ago'
                        },
                        {
                            id: '2',
                            icon: 'door',
                            color: '#6B7280',
                            text: 'Staff Parking Gate B: Entry logged',
                            time: '8h ago'
                        },
                        {
                            id: '3',
                            icon: 'book',
                            color: '#3B82F6',
                            text: 'Server Room Level 2: Maintenance access',
                            time: '2d ago'
                        }
                    ]
                });
            }, 800); // 800ms delay to simulate loading from a real database
        });
    }
};