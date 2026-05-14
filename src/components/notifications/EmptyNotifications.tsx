import React from 'react';
import { View, Text } from 'react-native';
import { BellRing } from 'lucide-react-native';

export function EmptyNotifications() {
    return (
        <View className="flex-1 items-center justify-center py-20 w-full">
            <BellRing size={48} color="#CBD5E1" />
            <Text className="text-lg font-bold text-gray-900 mt-4 mb-2 text-center">
                You're all caught up!
            </Text>
            <Text className="text-sm text-slate-500 text-center px-8">
                When you get new notifications, they'll show up here.
            </Text>
        </View>
    );
}