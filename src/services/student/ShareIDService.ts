export interface BasicProofPayload {
    type: 'HTU_BASIC_PROOF';
    name: string;
    photo: string;
    status: string;
    university: string;
    expires: number;
}

export interface FullTranscriptPayload {
    type: 'HTU_FULL_TRANSCRIPT';
    name: string;
    studentId: string;
    major: string;
    gpa: string;
    degreeTokenId: string;
    merits: string[];
    did: string;
    expires: number;
}

export interface ShareIDData {
    name: string;
    studentId: string;
    major: string;
    gpa: string;
    did: string;
    degreeTokenId: string;
    merits: string[];
    university: string;
    expiresInSeconds: number;
    verificationBaseUrl: string;
}

export const ShareIDService = {
    getShareIDData: async (): Promise<ShareIDData> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    name: 'Ahmad Al-Hassan',
                    studentId: '2021050123',
                    major: 'Computer Science',
                    gpa: '3.8',
                    did: 'did:polygon:0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
                    degreeTokenId: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
                    merits: ['100hrs_volunteering', 'robotics_club_lead', 'deans_list_2024'],
                    university: 'Al Hussein Technical University',
                    expiresInSeconds: 300, // 5 minutes
                    verificationBaseUrl: 'https://verify.htu.edu.jo/id/'
                });
            }, 800);
        });
    }
};