import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useState, useEffect} from 'react';
import {View, Text, ScrollView, ActivityIndicator} from 'react-native';
import {GraduationCap} from 'lucide-react-native';
import {PixelIcon} from '@/src/assets/PixelIcon';
import {WalletSwitchToggle} from "@/src/components/walletTab/WalletSwitchToggle";
import {CredentialCard} from "@/src/components/walletTab/CredentialCard";
import {AccessPassItem} from "@/src/components/walletTab/AccessPassItem";
import {CredentialModal} from "@/src/components/walletTab/CredentialModal";
import {WalletTabService, WalletData, Credential} from "@/src/services/student/WalletTabService";

type ViewType = 'credentials' | 'access';

export function WalletTab() {
    const [activeView, setActiveView] = useState<ViewType>('credentials');
    const [selectedCredential, setSelectedCredential] = useState<Credential | null>(null);
    const [walletData, setWalletData] = useState<WalletData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            const data = await WalletTabService.getStudentWalletData();
            setWalletData(data);
            setIsLoading(false);
        };
        loadData();
    }, []);

    // Helper to render the correct icon based on the service string
    const renderIcon = (iconType: string) => {
        if (iconType === 'degree') return <GraduationCap size={32} color="#CA8A04"/>;
        // Cast to any to bypass strict type checking for the PixelIcon type prop,
        // assuming your service sends valid string literals ('hand', 'group', 'grade')
        return <PixelIcon type={iconType as any} size={32} color="#E31B23"/>;
    };

    if (isLoading || !walletData) {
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
                <Text className="text-3xl font-bold text-gray-900 mb-6">Wallet</Text>

                <WalletSwitchToggle
                    onPress={() => setActiveView('credentials')}
                    activeView={activeView}
                    onPress1={() => setActiveView('access')}
                />

                {/* Content */}
                {activeView === 'credentials' ? (
                    <View className="w-full">
                        {walletData.credentials.map((cred) => (
                            <View key={cred.id} className="w-full mb-6">
                                <CredentialCard
                                    title={cred.title}
                                    subtitle={cred.subtitle}
                                    icon={renderIcon(cred.iconType)}
                                    borderColor={cred.borderColor}
                                    isPremium={cred.isPremium}
                                    onClick={() => setSelectedCredential(cred)}
                                />
                            </View>
                        ))}
                    </View>
                ) : (
                    <View className="w-full">
                        {walletData.accessPasses.map((pass) => (
                            <View key={pass.id} className="w-full mb-6">
                                <AccessPassItem
                                    title={pass.title}
                                    status={pass.status}
                                    lastUsed={pass.lastUsed}
                                />
                            </View>
                        ))}
                    </View>
                )}
            </ScrollView>

            {selectedCredential && (
                <CredentialModal
                    credential={selectedCredential}
                    onClose={() => setSelectedCredential(null)}
                />
            )}
        </SafeAreaView>
    );
}


