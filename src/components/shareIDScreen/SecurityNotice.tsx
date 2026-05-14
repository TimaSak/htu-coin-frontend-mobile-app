import {Text, View} from "react-native";
import React from "react";

export function SecurityNotice() {
    return <View className="mt-6 mb-12 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <Text className="text-xs text-slate-600 leading-5">
            <Text className="font-bold text-gray-900">Privacy Notice: </Text>
            The QR code is cryptographically signed and expires after 5 minutes.
            The recipient can verify its authenticity on the Polygon blockchain without contacting HTU
            servers.
        </Text>
    </View>;
}
