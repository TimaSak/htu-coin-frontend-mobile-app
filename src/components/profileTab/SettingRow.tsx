import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';

interface SettingRowProps {
    icon: React.ReactNode;
    label: string;
    value: string;
    description?: string;
    toggle?: boolean;
    isEnabled?: boolean;
    onToggle?: () => void;
}

export function SettingRow({icon, label, value, description, toggle, isEnabled, onToggle}: SettingRowProps) {
    return (
        <>
            <View className="flex-row items-center gap-3 flex-1 pr-4">
                {icon}
                <View className="flex-1">
                    <Text className="font-bold text-gray-900">{label}</Text>
                    {description && <Text className="text-sm text-slate-600">{description}</Text>}
                </View>
            </View>

            {toggle ? (
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={onToggle}
                    className={`w-12 h-6 rounded-full justify-center px-1 ${
                        isEnabled ? 'bg-[#E31B23]' : 'bg-gray-300'
                    }`}
                >
                    <View
                        className={`w-4 h-4 bg-white rounded-full ${
                            isEnabled ? 'translate-x-6' : 'translate-x-0'
                        }`}
                    />
                </TouchableOpacity>
            ) : (
                <Text className="text-sm font-medium text-slate-600">{value}</Text>
            )}
        </>
    );
}