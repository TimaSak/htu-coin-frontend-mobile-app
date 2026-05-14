import React from 'react';
import { View, Text } from 'react-native';

export function AppInfo({ version }: { version: string }) {
    return <View className="items-center mb- mt-4 space-y-1">
        <Text className="text-sm text-slate-500 mb-1">HTU Coin {version}</Text>
        <Text className="text-sm text-slate-500 mb-1">Al Hussein Technical University</Text>
        <Text className="text-xs text-slate-500">Powered by Polygon • Self-Sovereign Identity</Text>
    </View>;
}