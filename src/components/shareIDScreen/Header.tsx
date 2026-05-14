import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {ChevronLeft} from 'lucide-react-native';

export function Header(props: { onPress: () => void }) {
    return <View className="bg-white border-b border-gray-200 px-6 py-4 pt-12 flex-row items-center gap-3">
        <TouchableOpacity
            onPress={props.onPress}
            activeOpacity={0.7}
            className="p-1 rounded-lg active:bg-gray-100"
        >
            <ChevronLeft size={24} color="#E31B23"/>
        </TouchableOpacity>
        <Text className="text-xl font-bold text-gray-900">Share Identity</Text>
    </View>;
}