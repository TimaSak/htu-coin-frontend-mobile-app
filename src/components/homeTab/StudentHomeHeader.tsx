import React from "react";
import {Text, TouchableOpacity, View} from "react-native";
import {PixelIcon} from "@/src/assets/PixelIcon";
import {Bell} from "lucide-react-native";

// Define the exact data this component needs
interface HomeHeaderProps {
    firstName: string;
    subtitle: string;
    isVerified: boolean;
    onNotificationPress: () => void;
}

export function StudentHomeHeader({firstName, subtitle, isVerified, onNotificationPress}: HomeHeaderProps) {
    return (
        <View className="flex-row items-start justify-between mb-8">
            {/* Left Column: Holds the Header Row and the Subtitle underneath */}
            <View className="flex-1 pr-4">

                {/* Header Row: Name + Verified Badge side-by-side */}
                <View className="flex-row items-center gap-2 mb-1">
                    <Text className="text-2xl font-bold text-gray-900">Hello, {firstName}</Text>

                    {isVerified && (
                        <View className="flex-row items-center gap-1 bg-green-100 px-2 py-1 rounded">
                            <PixelIcon type="checkmark" size={16} color="#10B981"/>
                            <Text className="text-xs font-bold text-green-700">Verified</Text>
                        </View>
                    )}
                </View>

                {/* Subtitle: Placed perfectly underneath the Name/Badge row */}
                <Text className="text-slate-600">{subtitle}</Text>
            </View>

            {/* Right Side: Bell Icon at the top right */}
            <TouchableOpacity
                className="relative mt-1"
                onPress={onNotificationPress}
                activeOpacity={0.7}
            >
                <Bell size={24} color="#475569"/>
                <View className="absolute -top-1 -right-1 w-3 h-3 bg-[#E31B23] rounded-full border-2 border-white"/>
            </TouchableOpacity>
        </View>
    );
}