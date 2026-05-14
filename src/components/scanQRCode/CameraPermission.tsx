// src/components/student/scanQRCode/CameraPermission.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export function CameraPermission({ onRequest }: { onRequest: () => void }) {
    return (
        <View className="absolute inset-0 items-center justify-center p-6 z-20">
            <View className="bg-white/95 p-6 rounded-2xl max-w-sm items-center border border-gray-200 shadow-lg">
                <Text className="text-xl font-bold text-gray-900 mb-2 text-center">
                    Camera Access Needed
                </Text>
                <Text className="text-sm text-slate-600 text-center mb-6 leading-5">
                    We need your camera permission to scan HTU QR codes, verify identities, and register attendance.
                </Text>
                <TouchableOpacity
                    onPress={onRequest}
                    className="w-full bg-[#E31B23] py-3.5 rounded-xl items-center active:opacity-90"
                >
                    <Text className="text-white font-bold text-base">Grant Access</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
