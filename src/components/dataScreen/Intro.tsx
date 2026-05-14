import React from "react";
import { View, Text } from "react-native";

export function Intro() {
    return <View className="px-6 py-6 border-b border-gray-200">
        <Text className="text-lg font-bold text-gray-900 mb-2">Your Self-Sovereign Data</Text>
        <Text className="text-sm text-slate-600 leading-5">
            Everything stored on your device. You control who sees it.
            Export anytime for GDPR compliance.
        </Text>
    </View>;
}
