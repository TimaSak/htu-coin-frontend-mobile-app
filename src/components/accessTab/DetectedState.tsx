import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Pressable, Easing } from 'react-native';
import {PixelKey} from "@/src/components/accessTab/PixelKey";

export function DetectedState({ onTap, gateName, isProcessing }: { onTap: () => void, gateName: string, isProcessing: boolean }) {
    const entryAnim = useRef(new Animated.Value(0)).current;
    const shadowPulse = useRef(new Animated.Value(0)).current;
    const bounceAnim = useRef(new Animated.Value(0)).current;
    const tapScale = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Entry animation
        Animated.spring(entryAnim, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }).start();

        // Box shadow replacement (scaling background circle)
        Animated.loop(
            Animated.timing(shadowPulse, {
                toValue: 1,
                duration: 1500,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            })
        ).start();

        // Finger bounce
        Animated.loop(
            Animated.sequence([
                Animated.timing(bounceAnim, { toValue: -5, duration: 500, useNativeDriver: true }),
                Animated.timing(bounceAnim, { toValue: 0, duration: 500, useNativeDriver: true })
            ])
        ).start();
    }, []);

    return (
        <Animated.View
            className="items-center"
            style={{
                opacity: entryAnim,
                transform: [{ scale: entryAnim.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }]
            }}
        >
            {/* Solid Lock Icon Button */}
            <Pressable
                onPress={onTap}
                onPressIn={() => Animated.spring(tapScale, { toValue: 0.95, useNativeDriver: true }).start()}
                onPressOut={() => Animated.spring(tapScale, { toValue: 1, useNativeDriver: true }).start()}
                className="relative w-64 h-64 mb-8 items-center justify-center"
            >
                <Animated.View style={{ transform: [{ scale: tapScale }] }} className="items-center justify-center w-full h-full relative">

                    {/* Animated shadow ring behind the main button */}
                    <Animated.View
                        className="absolute w-48 h-48 rounded-full bg-[#E31B23]"
                        style={{
                            transform: [{ scale: shadowPulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.25] }) }],
                            opacity: shadowPulse.interpolate({ inputRange: [0, 1], outputRange: [0.4, 0] })
                        }}
                    />

                    <View className="w-48 h-48 rounded-full bg-[#E31B23] items-center justify-center">
                        <PixelKey />
                    </View>

                </Animated.View>
            </Pressable>

            <Text className="text-2xl font-bold text-gray-900 mb-2 text-center">{gateName} Detected</Text>

            <Text className="text-slate-600 mb-8 text-center">
                {isProcessing ? "Verifying Credentials..." : "Tap to unlock"}
            </Text>

            {!isProcessing && (
                <Animated.Text className="text-5xl" style={{ transform: [{ translateY: bounceAnim }] }}>↑</Animated.Text>
            )}
        </Animated.View>
    );
}