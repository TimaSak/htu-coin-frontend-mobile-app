import React from 'react';
import {View, Text} from 'react-native';
import {Shield, Users} from 'lucide-react-native';
import {SettingRow} from "@/src/components/profileTab/SettingRow";
import {SecuritySettings} from "@/src/services/student/ProfileTabService";

interface SecuritySectionProps {
    security: SecuritySettings;
    onToggleBiometrics: () => void;
}

export function SecuritySection({security, onToggleBiometrics}: SecuritySectionProps) {
    return (
        <View className="mb-8">
            <Text className="text-lg font-bold text-gray-900 mb-4">Security</Text>

            <View className="gap-3">
                <View className=" flex-row items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
                    <SettingRow
                        icon={<Users size={20} color="#E31B23"/>}
                        label="Guardians"
                        value={`${security.guardiansActive}/${security.guardiansTotal} Active`}
                        description="Social Recovery enabled"
                    />
                </View>

                <View className=" flex-row items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
                    <SettingRow
                        icon={<Shield size={20} color="#E31B23"/>}
                        label="Biometrics"
                        value={security.biometricsEnabled ? "Enabled" : "Disabled"}
                        description="FaceID protection"
                        toggle
                        isEnabled={security.biometricsEnabled}
                        onToggle={onToggleBiometrics}
                    />
                </View>

            </View>
        </View>
    );
}