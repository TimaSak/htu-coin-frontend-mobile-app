export const HomeTabService = {
    // We use async/await to simulate a real network request
    getStudentHomeData: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    user: {
                        firstName: 'Ahmad',
                        fullName: 'Ahmad Al-Hassan',
                        major: 'Computer Science',
                        year: 3,
                        isVerified: true,
                        avatarUrl: 'https://ui-avatars.com/api/?name=Ahmad+Al-Hassan&background=E31B23&color=fff&size=200',
                    },
                    identity: {
                        studentId: '2021050123',
                        did: 'did:polygon:0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
                        qrPayload: 'htu-verify://student/2021050123?token=abc123xyz',
                    },
                    recentActivity: [
                        { id: '1', icon: 'book', color: '#E31B23', text: 'Library: Intro to Algorithms due in 2 days.', time: '3h ago' },
                        { id: '2', icon: 'coin', color: '#F59E0B', text: '+50 Voting Weight earned (Club President).', time: '1d ago' },
                        { id: '3', icon: 'door', color: '#6B7280', text: 'Gym Access: 2 hours ago.', time: '2h ago' },
                    ]
                });
            }, 800); // 800ms delay to simulate loading from a real database
        });
    }
};