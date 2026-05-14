export interface SecuritySettings {
    guardiansActive: number;
    guardiansTotal: number;
    biometricsEnabled: boolean;
}

export interface ProfileData {
    did: string;
    security: SecuritySettings;
    appVersion: string;
}

export const ProfileTabService = {
    getEmployeeProfileData: async (): Promise<ProfileData> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    did: 'did:polygon:0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
                    security: {
                        guardiansActive: 2,
                        guardiansTotal: 3,
                        biometricsEnabled: true,
                    },
                    appVersion: 'v2.0.1'
                });
            }, 800);
        });
    },

    // Mock endpoint to update biometrics setting on the backend
    updateBiometricsSetting: async (enabled: boolean): Promise<boolean> => {
        return new Promise((resolve) => setTimeout(() => resolve(true), 500));
    }
};