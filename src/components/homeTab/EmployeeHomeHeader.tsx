import React from "react";
import {Text, TouchableOpacity, View} from "react-native";
import {PixelIcon} from "@/src/assets/PixelIcon";
import {Bell} from "lucide-react-native";
import {PixelShield} from "@/src/assets/PixelShield";

// Define the exact data this component needs
interface HomeHeaderProps {
    title: string;
    firstName: string;
    subtitle: string;
    onNotificationPress: () => void;
}

export function EmployeeHomeHeader({ title, firstName, subtitle, onNotificationPress}: HomeHeaderProps) {
    return (
        <View className="flex-row items-start justify-between mb-8">
            {/* Left Column: Holds the Header Row and the Subtitle underneath */}
            <View className="flex-1 pr-4">

                {/* Header Row: Name + Verified Badge side-by-side */}
                <View className="flex-row items-center gap-2 mb-1">
                    <Text className="text-2xl font-bold text-gray-900">Hello,</Text>
                    <Text className="text-2xl font-bold text-gray-900">{title}</Text>
                    <Text className="text-2xl font-bold text-gray-900">{firstName}</Text>

                    <View className="flex-row items-center gap-1 bg-blue-100 px-2 py-1 rounded">
                        <PixelShield size={16} color="#3B82F6"/>
                        {/* Replaced <span> with <Text> */}
                        <Text className="text-xs font-bold text-blue-700">Staff</Text>
                    </View>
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