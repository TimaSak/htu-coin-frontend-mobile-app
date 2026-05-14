import {Text, View} from "react-native";
import React from "react";

export
function ActivityStat({facility, visits, lastVisit}: { facility: string; visits: number; lastVisit: string }) {
    return (
        <View className=" pl-3 flex-row items-center justify-between">
            <View className="flex-1">
                <Text className="text-sm font-bold text-gray-900">{facility}</Text>
                <Text className="text-xs text-slate-600 mt-0.5">Last visit: {lastVisit}</Text>
            </View>
            <View className="items-end">
                <Text className="text-lg font-mono font-bold text-[#E31B23]">{visits}</Text>
                <Text className="text-xs text-slate-500">visits</Text>
            </View>
        </View>
    );
}