import React from 'react';
import {View, Text} from 'react-native';
import QRCode from 'react-native-qrcode-svg';

export function QRCodeSection(props: { shareLevel: "basic" | "full", value: string, s: string }) {
    return <View className={`rounded-lg p-6 mb-6 border-2 ${
        props.shareLevel === "basic"
            ? "bg-white border-gray-200"
            : "bg-yellow-50 border-yellow-500"
    }`}>
        {/* Description */}
        <View className="mb-6">
            {props.shareLevel === "basic" ? (
                <>
                    <Text className="font-bold text-gray-900 mb-2 text-base">Basic Proof Mode</Text>
                    <Text className="text-sm text-slate-600 leading-5">
                        Shares only your <Text className="font-bold text-gray-900">Name</Text>, <Text
                        className="font-bold text-gray-900">Photo</Text>, and <Text
                        className="font-bold text-gray-900"> Active Student </Text> status.
                        Best for campus entry or student discounts.
                    </Text>
                </>
            ) : (
                <>
                    <View className="flex-row items-center gap-2 mb-2">
                        <Text className="font-bold text-gray-900 text-base">Full Transcript Mode</Text>
                        <View className="bg-yellow-200 px-2 py-0.5 rounded">
                            <Text className="text-xs text-yellow-800 font-bold">Premium</Text>
                        </View>
                    </View>
                    <Text className="text-sm text-slate-600 leading-5">
                        Shares your <Text className="font-bold text-gray-900">full academic
                        history</Text>, <Text className="font-bold text-gray-900">GPA</Text>, <Text
                        className="font-bold text-gray-900">Degree Token ID</Text>, and <Text
                        className="font-bold text-gray-900">Merit Logs</Text>.
                        Use for job interviews or official verification.
                    </Text>
                </>
            )}
        </View>

        {/* QR Code */}
        <View className="bg-white p-6 rounded-lg items-center justify-center mb-4">
            <QRCode
                value={props.value}
                size={240}
                color={props.shareLevel === "basic" ? "#E31B23" : "#F59E0B"}
                backgroundColor="#FFFFFF"
            />
        </View>

        {/* Timer */}
        <View className="items-center">
            <Text className="text-sm text-slate-600 mb-1">Code expires in</Text>
            <Text className="text-2xl font-mono font-bold text-[#E31B23]">
                {props.s}
            </Text>
        </View>
    </View>;
}
