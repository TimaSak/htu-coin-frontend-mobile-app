import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import {PixelKeyInLock} from "@/src/components/accessTab/PixelKeyInLock";

export function SuccessState({ message }: { message: string }) {
    const entryAnim = useRef(new Animated.Value(0)).current;
    const colorAnim = useRef(new Animated.Value(0)).current;
    const iconScale = useRef(new Animated.Value(0)).current;
    const textAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Fade in
        Animated.spring(entryAnim, { toValue: 1, useNativeDriver: true }).start();

        // Transition Color (Requires useNativeDriver: false)
        Animated.timing(colorAnim, { toValue: 1, duration: 500, useNativeDriver: false }).start();

        // Spring Icon
        Animated.spring(iconScale, { toValue: 1, tension: 200, friction: 15, delay: 100, useNativeDriver: true }).start();

        // Slide up text
        Animated.timing(textAnim, { toValue: 1, duration: 300, delay: 300, useNativeDriver: true }).start();
    }, []);

    const backgroundColor = colorAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['#E31B23', '#10B981'] // Red to Green
    });

    return (
        <Animated.View
            className="items-center"
            style={{
                opacity: entryAnim,
                transform: [{ scale: entryAnim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }]
            }}
        >
            {/* Green Success Box */}
            <Animated.View
                className="w-64 h-64 rounded-full items-center justify-center mb-8"
                style={{ backgroundColor }}
            >
                <Animated.View
                    style={{
                        transform: [
                            { scale: iconScale },
                            { rotate: iconScale.interpolate({ inputRange: [0, 1], outputRange: ['-180deg', '0deg'] }) }
                        ]
                    }}
                >
                    <PixelKeyInLock />
                </Animated.View>
            </Animated.View>

            <Animated.Text className="text-3xl font-bold text-green-600 text-center mb-2">
                Access Granted
            </Animated.Text>
            <Animated.Text className="text-sm text-slate-600 text-center">
                {message}
            </Animated.Text>
        </Animated.View>
    );
}