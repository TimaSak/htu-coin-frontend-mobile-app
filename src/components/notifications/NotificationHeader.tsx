import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';

interface NotificationHeaderProps {
    onBack: () => void;
}

export function NotificationHeader({ onBack }: NotificationHeaderProps) {
    return (
        <View className="bg-white border-b border-gray-100 px-6 py-4 pt-12 flex-row items-center">
            <TouchableOpacity
                onPress={onBack}
                activeOpacity={0.7}
                className="p-1 rounded-lg active:bg-gray-100 mr-3"
            >
                <ChevronLeft size={24} color="#E31B23" />
            </TouchableOpacity>
            <Text className="text-xl font-bold text-gray-900">Notifications</Text>
        </View>
    );
}