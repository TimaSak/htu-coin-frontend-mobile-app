import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing } from 'react-native';

export function IdleState() {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const pulse1 = useRef(new Animated.Value(0)).current;
    const pulse2 = useRef(new Animated.Value(0)).current;
    const pulse3 = useRef(new Animated.Value(0)).current;
    const dotScale = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Fade in component
        Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();

        // Helper to start looping pulses with stagger delays
        const createPulse = (anim: Animated.Value, delay: number) => {
            setTimeout(() => {
                Animated.loop(
                    Animated.timing(anim, {
                        toValue: 1,
                        duration: 2000,
                        easing: Easing.out(Easing.ease),
                        useNativeDriver: true,
                    })
                ).start();
            }, delay);
        };

        createPulse(pulse1, 0);
        createPulse(pulse2, 600);
        createPulse(pulse3, 1200);

        // Center dot breathing
        Animated.loop(
            Animated.sequence([
                Animated.timing(dotScale, { toValue: 1, duration: 750, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                Animated.timing(dotScale, { toValue: 0, duration: 750, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
            ])
        ).start();
    }, []);

    const getPulseStyle = (anim: Animated.Value) => ({
        transform: [{
            scale: anim.interpolate({ inputRange: [0, 1], outputRange: [1, 2] })
        }],
        opacity: anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.8, 0.4, 0] })
    });

    return (
        <Animated.View style={{ opacity: fadeAnim }} className="items-center">
            {/* Pulsing Radar */}
            <View className="relative w-64 h-64 justify-center items-center mb-8">
                <Animated.View className="absolute w-full h-full rounded-full border-2 border-[#E31B23]" style={getPulseStyle(pulse1)} />
                <Animated.View className="absolute w-full h-full rounded-full border-2 border-[#E31B23]" style={getPulseStyle(pulse2)} />
                <Animated.View className="absolute w-full h-full rounded-full border-2 border-[#E31B23]" style={getPulseStyle(pulse3)} />

                {/* Center dot */}
                <Animated.View
                    className="w-4 h-4 bg-[#E31B23] rounded-full"
                    style={{
                        transform: [{
                            scale: dotScale.interpolate({ inputRange: [0, 1], outputRange: [1, 1.2] })
                        }]
                    }}
                />
            </View>

            <Text className="text-xl text-slate-600 text-center">Searching for HTU Turnstiles...</Text>
        </Animated.View>
    );
}