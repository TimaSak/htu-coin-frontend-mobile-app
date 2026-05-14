import {Animated, Text, TouchableOpacity, View} from "react-native";
import {Download} from "lucide-react-native";
import React from "react";

export function ExportFooter(props: {
    onPress: () => void,
    disabled: boolean,
    rotate: Animated.AnimatedInterpolation<number | string>
}) {
    return <View className="bg-white border-t border-gray-200 px-6 py-4 pb-8">
        <TouchableOpacity
            onPress={props.onPress}
            disabled={props.disabled}
            activeOpacity={0.8}
            className={`w-full py-4 px-6 rounded-lg flex-row items-center justify-center gap-2 ${
                props.disabled ? "bg-gray-400" : "bg-[#E31B23]"
            }`}
        >
            {props.disabled ? (
                <>
                    <Animated.View style={{transform: [{rotate: props.rotate}]}}>
                        <Download className="mr-3" size={20} color="#FFFFFF"/>
                    </Animated.View>
                    <Text className="text-white font-bold text-base">Exporting...</Text>
                </>
            ) : (
                <>
                    <Download className="mr-2" size={20} color="#FFFFFF"/>
                    <Text className="text-white font-bold text-base">Export as JSON</Text>
                </>
            )}
        </TouchableOpacity>
        <Text className="text-xs text-center text-slate-500 mt-3">
            GDPR Compliant • Data Portability Right
        </Text>
    </View>;
}