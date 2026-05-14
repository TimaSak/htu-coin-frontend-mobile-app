import React, { useEffect, useRef } from 'react';
import { Animated, Vibration } from 'react-native';
import { PixelX } from "@/src/components/accessTab/PixelX";

export function DeniedState({ message }: { message: string }) {
    const entryAnim = useRef(new Animated.Value(0)).current;
    const shakeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Fade in
        Animated.spring(entryAnim, { toValue: 1, useNativeDriver: true }).start();

        // Shake animation for error
        Animated.sequence([
            Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
            Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
            Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
            Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true })
        ]).start();

        // Haptic error pattern
        Vibration.vibrate([0, 100, 50, 100]);
    }, []);

    return (
        <Animated.View
            className="items-center"
            style={{
                opacity: entryAnim,
                transform: [
                    { scale: entryAnim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) },
                    { translateX: shakeAnim }
                ]
            }}
        >
            <Animated.View className="w-64 h-64 rounded-full items-center justify-center mb-8 bg-[#DC2626]">
                <PixelX />
            </Animated.View>

            <Animated.Text className="text-3xl font-bold text-[#DC2626] text-center mb-2">
                Access Denied
            </Animated.Text>
            <Animated.Text className="text-sm text-slate-600 text-center px-6">
                {message}
            </Animated.Text>
        </Animated.View>
    );
}