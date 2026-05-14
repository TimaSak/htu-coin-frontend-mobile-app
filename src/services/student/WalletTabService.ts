// src/services/WalletTabService.ts

export interface CredentialDetail {
    issuer: string;
    date: string;
    hash: string;
    network: string;
    explorerUrl: string;
}

export interface Credential {
    id: string;
    title: string;
    subtitle: string;
    iconType: string; // 'degree', 'hand', 'group', 'grade'
    borderColor: string;
    isPremium: boolean;
    details: CredentialDetail;
}

export interface AccessPass {
    id: string;
    title: string;
    status: 'active' | 'expired' | 'restricted';
    lastUsed: string;
}

export interface WalletData {
    credentials: Credential[];
    accessPasses: AccessPass[];
}

export const WalletTabService = {
    getStudentWalletData: async (): Promise<WalletData> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    credentials: [
                        {
                            id: 'degree',
                            title: 'B.Sc. Computer Science',
                            subtitle: 'In Progress • Expected 2025',
                            iconType: 'degree',
                            borderColor: 'border-yellow-500',
                            isPremium: true,
                            details: {
                                issuer: 'Faculty of Engineering',
                                date: 'Expected May 2025',
                                hash: '0x8f3b2c1a9e7d6f4b2c8a1e9f7d6c4b2a8e1f9d7c6b4a2e8f1d9c7b6a4e2f8d1c',
                                network: 'Polygon PoS',
                                explorerUrl: 'https://polygonscan.com/tx/0x8f3b2c1a9e7d6f4b2c8a1e9f7d6c4b2a8e1f9d7c6b4a2e8f1d9c7b6a4e2f8d1c'
                            }
                        },
                        {
                            id: 'volunteering',
                            title: '100 Hours Community Service',
                            subtitle: 'Volunteering Merit',
                            iconType: 'hand',
                            borderColor: 'border-[#E31B23]',
                            isPremium: false,
                            details: {
                                issuer: 'student Affairs Office',
                                date: 'Minted: Jan 15, 2025',
                                hash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
                                network: 'Polygon PoS',
                                explorerUrl: 'https://polygonscan.com/tx/0x8f3b2c1a9e7d6f4b2c8a1e9f7d6c4b2a8e1f9d7c6b4a2e8f1d9c7b6a4e2f8d1c'
                            }
                        },
                        {
                            id: 'club',
                            title: 'Robotics Club Lead',
                            subtitle: 'Leadership Merit',
                            iconType: 'group',
                            borderColor: 'border-[#E31B23]',
                            isPremium: false,
                            details: {
                                issuer: 'student Activities Committee',
                                date: 'Minted: Sep 1, 2024',
                                hash: '0x9f8e7d6c5b4a3e2d1c0b9a8f7e6d5c4b3a2e1d0c9b8a7f6e5d4c3b2a1e0d9c8b',
                                network: 'Polygon PoS',
                                explorerUrl: 'https://polygonscan.com/tx/0x8f3b2c1a9e7d6f4b2c8a1e9f7d6c4b2a8e1f9d7c6b4a2e8f1d9c7b6a4e2f8d1c'
                            }
                        },
                        {
                            id: 'deans1',
                            title: "Dean's List 2024",
                            subtitle: 'Academic Excellence',
                            iconType: 'grade',
                            borderColor: 'border-[#E31B23]',
                            isPremium: false,
                            details: {
                                issuer: 'Faculty of AI',
                                date: 'Minted: Jun 30, 2024',
                                hash: '0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d',
                                network: 'Polygon PoS',
                                explorerUrl: 'https://polygonscan.com/tx/0x8f3b2c1a9e7d6f4b2c8a1e9f7d6c4b2a8e1f9d7c6b4a2e8f1d9c7b6a4e2f8d1c'
                            }
                        },
                        {
                            id: 'deans2',
                            title: "Dean's List 2024",
                            subtitle: 'Academic Excellence',
                            iconType: 'grade',
                            borderColor: 'border-[#E31B23]',
                            isPremium: false,
                            details: {
                                issuer: 'Faculty of AI',
                                date: 'Minted: Jun 30, 2024',
                                hash: '0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d',
                                network: 'Polygon PoS',
                                explorerUrl: 'https://polygonscan.com/tx/0x8f3b2c1a9e7d6f4b2c8a1e9f7d6c4b2a8e1f9d7c6b4a2e8f1d9c7b6a4e2f8d1c'
                            }
                        },
                        {
                            id: 'deans3',
                            title: "Dean's List 2024",
                            subtitle: 'Academic Excellence',
                            iconType: 'grade',
                            borderColor: 'border-[#E31B23]',
                            isPremium: false,
                            details: {
                                issuer: 'Faculty of AI',
                                date: 'Minted: Jun 30, 2024',
                                hash: '0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d',
                                network: 'Polygon PoS',
                                explorerUrl: 'https://polygonscan.com/tx/0x8f3b2c1a9e7d6f4b2c8a1e9f7d6c4b2a8e1f9d7c6b4a2e8f1d9c7b6a4e2f8d1c'
                            }
                        },
                        {
                            id: 'deans4',
                            title: "Dean's List 2024",
                            subtitle: 'Academic Excellence',
                            iconType: 'grade',
                            borderColor: 'border-[#E31B23]',
                            isPremium: false,
                            details: {
                                issuer: 'Faculty of AI',
                                date: 'Minted: Jun 30, 2024',
                                hash: '0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d',
                                network: 'Polygon PoS',
                                explorerUrl: 'https://polygonscan.com/tx/0x8f3b2c1a9e7d6f4b2c8a1e9f7d6c4b2a8e1f9d7c6b4a2e8f1d9c7b6a4e2f8d1c'
                            }
                        }
                    ],
                    accessPasses: [
                        { id: '1', title: 'Library', status: 'active', lastUsed: '2 hours ago' },
                        { id: '2', title: 'Dorm Room 304', status: 'active', lastUsed: '8 hours ago' },
                        { id: '3', title: 'Main Gate', status: 'active', lastUsed: '1 day ago' },
                        { id: '4', title: 'Lab Building A', status: 'expired', lastUsed: '30 days ago' },
                        { id: '9', title: 'Lab Building A', status: 'expired', lastUsed: '30 days ago' },
                        { id: '5', title: 'Lab Building A', status: 'expired', lastUsed: '30 days ago' },
                        { id: '6', title: 'Lab Building A', status: 'expired', lastUsed: '30 days ago' },
                        { id: '7', title: 'Lab Building A', status: 'expired', lastUsed: '30 days ago' },
                        { id: '8', title: 'Lab Building A', status: 'expired', lastUsed: '30 days ago' },
                    ]
                });
            }, 800);
        });
    }
};