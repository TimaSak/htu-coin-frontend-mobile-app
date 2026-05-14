import React from "react";
import {Animated, StyleSheet, Text, TouchableOpacity, View, Image} from "react-native";
import QRCode from "react-native-qrcode-svg";

interface EmployeeDigitalCardProps {
    onPress: () => void;
    frontRotateY: Animated.AnimatedInterpolation<number | string>;
    backRotateY: Animated.AnimatedInterpolation<number | string>;
    fullName: string;
    position: string;
    employeeId: string;
    did: string;
    avatarUrl?: string;
    qrPayload: string;
}

export function EmployeeDigitalCard({
                                        onPress,
                                        frontRotateY,
                                        backRotateY,
                                        fullName,
                                        position,
                                        employeeId,
                                        did,
                                        avatarUrl,
                                        qrPayload
                                    }: EmployeeDigitalCardProps) {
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
                        className="absolute inset-0 bg-white border-2 border-gray-100 rounded-xl pt-14 px-6 pb-4 shadow-lg overflow-hidden"
                    >
                        <View className="absolute top-0 left-0 right-0 h-10 bg-[#E31B23] flex-row items-center ">
                            <Text className="text-white text-sm font-bold tracking-wider ml-4">FACULTY MEMBER</Text>
                        </View>

                        <View className="flex-row items-start gap-4 h-full">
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
                                <Text className="text-sm text-slate-600 mb-1">Employee ID</Text>
                                <Text className="text-xl font-bold text-gray-900 mb-1">{fullName}</Text>
                                <Text className="text-sm text-slate-600 mb-2">{position}</Text>
                                <Text className="text-sm font-mono text-slate-500">ID: {employeeId}</Text>
                            </View>

                        </View>

                        <Text className="text-xs text-slate-400 text-center mt-2">Tap to Flip</Text>
                    </Animated.View>

                    {/* Back of card */}
                    <Animated.View
                        style={[
                            styles.card,
                            styles.cardBack,
                            {transform: [{rotateY: backRotateY}]},
                        ]}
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