import {Text, View} from "react-native";
import React from "react";

export function DataField({label, value, mono = false}: { label: string; value: string; mono?: boolean }) {
    return (
        <View className="ml-2 mb-0.5 mt-2">
            <Text className="text-sm font-bold text-gray-900 mb-1">{label}</Text>
            <Text className={`text-sm text-slate-600 ${mono ? 'font-mono' : ''}`}>
                {value}
            </Text>
        </View>
    );
}
