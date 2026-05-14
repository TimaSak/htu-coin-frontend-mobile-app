// src/services/student/DataScreenService.ts

export interface IdentityData {
    did: string;
    publicKey: string;
    walletAddress: string;
    network: string;
    accountCreated: string;
}

export interface MeritCredential {
    name: string;
    date: string;
}

export interface AcademicData {
    degree: string;
    status: string;
    expectedGraduation: string;
    gpa: string;
    creditsCompleted: string;
    merits: MeritCredential[];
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

export interface StudentDataPayload {
    identity: IdentityData;
    academic: AcademicData;
    activity: ActivityData;
}

export const DataScreenService = {
    getStudentData: async (): Promise<StudentDataPayload> => {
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
                    academic: {
                        degree: "B.Sc. Computer Science",
                        status: "In Progress (Year 3)",
                        expectedGraduation: "May 2025",
                        gpa: "3.8 / 4.0",
                        creditsCompleted: "92 / 132",
                        merits: [
                            { name: "100 Hours Community Service", date: "Jan 2025" },
                            { name: "Robotics Club Lead", date: "Sep 2024" },
                            { name: "Dean's List 2024", date: "Jun 2024" }
                        ]
                    },
                    activity: {
                        logs: [
                            { facility: "Library", visits: 45, lastVisit: "2 hours ago" },
                            { facility: "Gym", visits: 12, lastVisit: "3 days ago" },
                            { facility: "Lab Building A", visits: 28, lastVisit: "1 day ago" },
                            { facility: "Cafeteria", visits: 67, lastVisit: "5 hours ago" },
                            { facility: "Main Gate", visits: 124, lastVisit: "8 hours ago" }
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