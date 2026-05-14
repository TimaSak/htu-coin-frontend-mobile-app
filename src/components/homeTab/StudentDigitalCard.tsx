import React from "react";
import {Animated, StyleSheet, Text, TouchableOpacity, View, Image} from "react-native";
import QRCode from "react-native-qrcode-svg";

interface StudentDigitalCardProps {
    onPress: () => void;
    frontRotateY: Animated.AnimatedInterpolation<number | string>;
    backRotateY: Animated.AnimatedInterpolation<number | string>;
    fullName: string;
    major: string;
    studentId: string;
    did: string;
    avatarUrl?: string;
    qrPayload: string;
}

export function StudentDigitalCard({
                                       onPress,
                                       frontRotateY,
                                       backRotateY,
                                       fullName,
                                       major,
                                       studentId,
                                       did,
                                       avatarUrl,
                                       qrPayload
                                   }: StudentDigitalCardProps) {
    return (
        <View className="mb-8">
            <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
                <View className="w-full h-52 relative">
                    {/* Front of card */}
                    <Animated.View
                        style={[
                            styles.card,
                            {transform: [{rotateY: frontRotateY}]},
                        ]}
                        className="absolute inset-0 bg-red-50 border-2 border-red-200 rounded-xl p-6 shadow-lg"
                    >
                        <View className="flex-row items-start gap-4 h-full">
                            {/* student Photo */}
                            <View
                                className="w-20 h-20 bg-gray-300 rounded-lg items-center justify-center overflow-hidden">
                                {avatarUrl ? (
                                    <Image
                                        source={{uri: avatarUrl}}
                                        className="w-full h-full"
                                        resizeMode="cover"
                                    />
                                ) : (
                                    <Text className="text-2xl">👤</Text>
                                )}
                            </View>

                            {/* Info */}
                            <View className="flex-1">
                                <Text className="text-sm text-slate-600 mb-1">Student ID</Text>
                                <Text className="text-xl font-bold text-gray-900 mb-1">{fullName}</Text>
                                <Text className="text-sm text-slate-600 mb-3">{major}</Text>
                                <Text className="text-sm font-mono text-slate-500">ID: {studentId}</Text>
                            </View>

                        </View>

                        <Text className="text-sm text-slate-500 text-center mt-2">Tap to Flip</Text>
                    </Animated.View>

                    {/* Back of card */}
                    <Animated.View
                        style={[
                            styles.card,
                            styles.cardBack,
                            {transform: [{rotateY: backRotateY}]},
                        ]}
                        // Changed to flex-row and items-center to align things side-by-side
                        className="absolute inset-0 bg-gray-900 rounded-xl p-6 shadow-lg flex-row items-center"
                    >
                        {/* Left Side: QR Code */}
                        <View className="w-32 h-32 bg-white rounded-lg p-2 flex-shrink-0 justify-center items-center">
                            <QRCode
                                value={qrPayload}
                                size={112}
                                backgroundColor="#FFFFFF"
                                color="#000000"
                            />
                        </View>

                        {/* Right Side: Text Content */}
                        <View className="flex-1 ml-6 flex-col justify-center">
                            <Text className="text-sm text-gray-400 mb-4 tracking-wider">
                                DIGITAL IDENTITY
                            </Text>

                            <View className="flex-col">
                                <Text className="text-xs text-gray-500 mb-1 font-mono">DID</Text>
                                <Text className="text-sm text-white font-mono flex-wrap">
                                    {did}
                                </Text>
                            </View>
                        </View>
                    </Animated.View>
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        width: '100%',
        height: '100%',
        backfaceVisibility: 'hidden',
    },
    cardBack: {
        position: 'absolute',
        top: 0,
    },
});