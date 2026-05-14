import {Text, TouchableOpacity, View} from "react-native";
import {ChevronLeft} from "lucide-react-native";
import React from "react";

export function Header(props: { onPress: () => void }) {
    return <View
        className="relative z-20 bg-black/70 border-b border-gray-700 px-6 py-4 pt-12 flex-row items-center gap-3">
        <TouchableOpacity
            onPress={props.onPress}
            activeOpacity={0.7}
            className="p-1 rounded-lg active:bg-gray-800"
        >
            <ChevronLeft size={24} color="#E31B23"/>
        </TouchableOpacity>
        <Text className="text-xl font-bold text-white">Scan QR Code</Text>
    </View>;
}
