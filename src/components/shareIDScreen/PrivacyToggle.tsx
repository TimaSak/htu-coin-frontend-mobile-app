import {Text, TouchableOpacity, View} from "react-native";
import React from "react";

export function PrivacyToggle(props: { onPress: () => void, shareLevel: "basic" | "full", onPress1: () => void }) {
    return (
        <View className="mb-8">
            <Text className="text-lg font-bold text-gray-900 mb-3">Choose Data Level</Text>
            <View className="flex-row bg-gray-100 rounded-lg p-1">
                <TouchableOpacity
                    onPress={props.onPress}
                    className={`flex-1 py-3 px-4 rounded-md transition-colors ${
                        props.shareLevel === "basic" ? "bg-[#E31B23]" : "bg-transparent"
                    }`}
                >
                    <Text
                        className={`text-center font-bold ${
                            props.shareLevel === "basic" ? "text-white" : "text-slate-600"
                        }`}
                    >
                        Basic Proof
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={props.onPress1}
                    className={`flex-1 py-3 px-4 rounded-md transition-colors ${
                        props.shareLevel === "full" ? "bg-[#E31B23]" : "bg-transparent"
                    }`}
                >
                    <Text
                        className={`text-center font-bold ${
                            props.shareLevel === "full" ? "text-white" : "text-slate-600"
                        }`}
                    >
                        Full Transcript
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
