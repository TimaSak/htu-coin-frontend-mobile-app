export interface AccessPass {
    id: string;
    title: string;
    status: 'active' | 'expired' | 'restricted';
    lastUsed: string;
}

export interface PassesDataResponse {
    accessPasses: AccessPass[];
}

export const PassesTabService = {
    getPassesData: async (): Promise<PassesDataResponse> => {
        return new Promise<PassesDataResponse>((resolve) => {
            setTimeout(() => {
                resolve({
                    accessPasses: [
                        { id: '1', title: 'Library', status: 'active', lastUsed: '2 hours ago' },
                        { id: '2', title: 'Dorm Room 304', status: 'active', lastUsed: '8 hours ago' },
                        { id: '3', title: 'Main Gate', status: 'active', lastUsed: '1 day ago' },
                        { id: '4', title: 'Lab Building A', status: 'expired', lastUsed: '30 days ago' },
                        { id: '9', title: 'Lab Building A', status: 'expired', lastUsed: '30 days ago' },
                        { id: '5', title: 'Lab Building A', status: 'expired', lastUsed: '30 days ago' },
                        { id: '6', title: 'Lab Building A', status: 'expired', lastUsed: '30 days ago' },
                        { id: '7', title: 'Lab Building A', status: 'expired', lastUsed: '30 days ago' },
                        { id: '8', title: 'Lab Building A', status: 'restricted', lastUsed: '30 days ago' },
                    ]
                });
            }, 800);
        });
    }
};