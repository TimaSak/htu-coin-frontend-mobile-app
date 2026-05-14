import React, {useState, useEffect} from 'react';
import {Text, ScrollView, ActivityIndicator, View, Clipboard} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {IdentitySection} from "@/src/components/profileTab/IdentitySection";
import {SecuritySection} from "@/src/components/profileTab/SecuritySection";
import {DataPrivacySection} from "@/src/components/profileTab/DataPrivacySection";
import {AppInfo} from "@/src/components/profileTab/AppInfo";
import {ProfileTabService, ProfileData} from "@/src/services/employee/ProfileTabService";

export function ProfileTab() {
    const [copied, setCopied] = useState(false);
    const [profileData, setProfileData] = useState<ProfileData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            const data = await ProfileTabService.getEmployeeProfileData();
            setProfileData(data);
            setIsLoading(false);
        };
        loadData();
    }, []);

    const handleCopy = () => {
        if (!profileData?.did) return;

        try {
            // Use core React Native's legacy clipboard as an offline fallback
            Clipboard.setString(profileData.did);
        } catch (error) {
            console.warn("Native clipboard write failed. Simulating copy behavior.", error);
        }

        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleToggleBiometrics = async () => {
        if (!profileData) return;
        const newStatus = !profileData.security.biometricsEnabled;
        setProfileData({
            ...profileData,
            security: {...profileData.security, biometricsEnabled: newStatus}
        });
        await ProfileTabService.updateBiometricsSetting(newStatus);
    };

    if (isLoading || !profileData) {
        return (
            <View className="flex-1 bg-white items-center justify-center">
                <ActivityIndicator size="large" color="#E31B23"/>
            </View>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-white" edges={['top']}>
            <ScrollView
                className="flex-1"
                contentContainerStyle={{
                    paddingLeft: 24,   // px-6
                    paddingRight: 24,  // px-6
                    paddingTop: 24,    // pt-6
                    paddingBottom: 40, // pb-10
                    flexGrow: 1,
                }}
                showsVerticalScrollIndicator={false}
            >
                <Text className="text-3xl font-bold text-gray-900 mb-8">Settings</Text>

                <IdentitySection
                    onPress={handleCopy}
                    copied={copied}
                    did={profileData.did}
                />

                <SecuritySection
                    security={profileData.security}
                    onToggleBiometrics={handleToggleBiometrics}
                />

                <DataPrivacySection/>

                <AppInfo version={profileData.appVersion}/>
            </ScrollView>
        </SafeAreaView>
    );
}
