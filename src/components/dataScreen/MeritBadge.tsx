import {View, Text} from "react-native";
import React from "react";

export function MeritBadge({name, date}: { name: string; date: string }) {
    return (
        <View className="flex-row items-center justify-between bg-white rounded mb-1 px-3 py-2 border border-gray-200">
            <Text className="text-xs text-gray-900">{name}</Text>
            <Text className="text-xs text-slate-500">{date}</Text>
        </View>
    );
}
