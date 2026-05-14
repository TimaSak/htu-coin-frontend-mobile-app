// src/components/student/homeTab/QuickActions.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Camera, Database, Share2 } from "lucide-react-native";

export type QuickActionType = 'share' | 'scan' | 'data';

interface StudentQuickActionsProps {
    // 👇 Instead of a simple identifier, onAction receives the target screen name
    onAction: (targetScreen: string) => void;

    // Optional prop to specify which actions to display
    actions?: QuickActionType[];

    // 👇 Dictates exactly which screen name each action should map to
    navigationMap?: {
        share?: string;
        scan?: string;
        data?: string;
    };
}

export function QuickActions({
                                        onAction,
                                        actions = ['share', 'scan', 'data'],
                                        // 👇 Default maps for standard student flows so existing screens don't break
                                        navigationMap = {
                                            share: 'ShareId',
                                            scan: 'ScanQr',
                                            data: 'MyData'
                                        }
                                    }: StudentQuickActionsProps) {

    const handlePress = (action: QuickActionType) => {
        const targetScreen = navigationMap[action];
        if (targetScreen) {
            onAction(targetScreen);
        }
    };

    return (
        <View className="flex-row justify-between items-center mb-8">
            {actions.includes('share') && (
                <ActionButton
                    icon={<Share2 size={20} color="#E31B23"/>}
                    label="Share ID"
                    onClick={() => handlePress('share')}
                />
            )}
            {actions.includes('scan') && (
                <ActionButton
                    icon={<Camera size={20} color="#E31B23"/>}
                    label="Scan QR"
                    onClick={() => handlePress('scan')}
                />
            )}
            {actions.includes('data') && (
                <ActionButton
                    icon={<Database size={20} color="#E31B23"/>}
                    label="My Data"
                    onClick={() => handlePress('data')}
                />
            )}
        </View>
    );
}

function ActionButton({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
    return (
        <TouchableOpacity
            onPress={onClick}
            activeOpacity={0.7}
            className="w-[31%] flex-col items-center justify-center p-4 bg-white border border-gray-200 rounded-lg active:border-[#E31B23] flex-grow mx-1"
        >
            <View className="mb-2">{icon}</View>
            <Text className="text-xs font-medium text-gray-900 text-center">{label}</Text>
        </TouchableOpacity>
    );
}