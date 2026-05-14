// src/components/authScreen/MintingAnimation.tsx
import React, { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View, Easing, Alert } from "react-native";
import { HTUCoinLogo } from "@/src/assets/HTUCoinLogo";
import { AuthService } from "@/src/services/auth/AuthService";

interface MintingAnimationProps {
    onComplete: () => void;
    isRecoveryMode: boolean;
    universityId?: string;
}

const PIXEL_COUNT = 16;
const PIXEL_SIZES = [6, 8, 10];
const SPLASH_COLORS = ["#E31B23", "#FCA5A5", "#EF4444", "#DC2626"];

export function MintingAnimation({ onComplete, isRecoveryMode, universityId = "" }: MintingAnimationProps) {
    const [stage, setStage] = useState(0);
    const stages = isRecoveryMode
        ? ['Locating backup...', 'Restoring cryptographic context...', 'Done.']
        : ['Generating Keys...', 'Minting Identity...', 'Done.'];

    const rotateAnim = useRef(new Animated.Value(0)).current;
    const splashAnim = useRef(new Animated.Value(0)).current;

    const pixels = useRef(
        Array.from({ length: PIXEL_COUNT }).map(() => {
            const angle = Math.random() * Math.PI * 2;
            const distance = 45 + Math.random() * 55;

            return {
                targetX: Math.cos(angle) * distance,
                targetY: Math.sin(angle) * distance,
                size: PIXEL_SIZES[Math.floor(Math.random() * PIXEL_SIZES.length)],
                color: SPLASH_COLORS[Math.floor(Math.random() * SPLASH_COLORS.length)],
                delay: Math.random() * 0.4
            };
        })
    ).current;

    useEffect(() => {
        // Run spin configuration loop
        Animated.loop(
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration: 2500,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();

        Animated.loop(
            Animated.timing(splashAnim, {
                toValue: 1,
                duration: 1800,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            })
        ).start();

        const processBlockchainAssembly = async () => {
            try {
                // Step A: Stage 1 Setup Progress tracking
                setStage(0);
                await new Promise(r => setTimeout(r, 1500));

                // Step B: Stage 2 - Run real mock blockchain operations
                setStage(1);
                if (isRecoveryMode) {
                    await AuthService.recoverCryptographicContext(universityId);
                } else {
                    const result = await AuthService.mintSovereignIdentity(universityId);
                    if (!result.success) {
                        Alert.alert("Minting Failed", result.message);
                        return;
                    }
                }

                // Step C: Complete Flow
                setStage(2);
                await new Promise(r => setTimeout(r, 1000));
                onComplete();
            } catch (err) {
                console.error(err);
            }
        };

        processBlockchainAssembly();
    }, []);

    const rotation = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <View className="items-center justify-center">
            <View className="w-48 h-48 items-center justify-center mb-10 relative">

                {pixels.map((pixel, i) => {
                    const startScale = pixel.delay;

                    const translateX = splashAnim.interpolate({
                        inputRange: [startScale, 1],
                        outputRange: [0, pixel.targetX],
                        extrapolate: 'clamp'
                    });

                    const translateY = splashAnim.interpolate({
                        inputRange: [startScale, 1],
                        outputRange: [0, pixel.targetY],
                        extrapolate: 'clamp'
                    });

                    const opacity = splashAnim.interpolate({
                        inputRange: [startScale, 0.8, 1],
                        outputRange: [1, 1, 0],
                        extrapolate: 'clamp'
                    });

                    return (
                        <Animated.View
                            key={i}
                            style={[
                                styles.pixel,
                                {
                                    width: pixel.size,
                                    height: pixel.size,
                                    backgroundColor: pixel.color,
                                    opacity: opacity,
                                    transform: [
                                        { translateX },
                                        { translateY }
                                    ]
                                }
                            ]}
                        />
                    );
                })}

                <Animated.View style={{ transform: [{ rotate: rotation }], zIndex: 10 }}>
                    <HTUCoinLogo size={90} />
                </Animated.View>
            </View>
            <Text className="text-xl font-mono font-bold text-gray-900 text-center px-4">
                {stages[stage]}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    pixel: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginTop: -4,
        marginLeft: -4,
        borderRadius: 1, // Sharp block edges
    }
});