export interface IdentityData {
    did: string;
    publicKey: string;
    walletAddress: string;
    network: string;
    accountCreated: string;
}

export interface ActivityStatLog {
    facility: string;
    visits: number;
    lastVisit: string;
}

export interface ActivityData {
    logs: ActivityStatLog[];
    totalCheckIns: number;
    mostFrequentLocation: string;
    dataRetentionPeriod: string;
}

export interface EmployeeDataPayload {
    identity: IdentityData;
    activity: ActivityData;
}

export const DataScreenService = {
    getEmployeeData: async (): Promise<EmployeeDataPayload> => {
        return new Promise((resolve) => {
            // Simulate 800ms network round-trip delay
            setTimeout(() => {
                resolve({
                    identity: {
                        did: "did:polygon:0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
                        publicKey: "0x04a8b7c2d9e1f3...",
                        walletAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
                        network: "Polygon PoS (Chain ID: 137)",
                        accountCreated: "September 1, 2024"
                    },
                    activity: {
                        logs: [
                            {facility: "Library", visits: 45, lastVisit: "2 hours ago"},
                            {facility: "Gym", visits: 12, lastVisit: "3 days ago"},
                            {facility: "Lab Building A", visits: 28, lastVisit: "1 day ago"},
                            {facility: "Cafeteria", visits: 67, lastVisit: "5 hours ago"},
                            {facility: "Main Gate", visits: 124, lastVisit: "8 hours ago"}
                        ],
                        totalCheckIns: 276,
                        mostFrequentLocation: "Main Gate",
                        dataRetentionPeriod: "90 days (rolling)"
                    }
                });
            }, 800);
        });
    }
};