import React, { useEffect, useRef } from 'react';
import { View, Text, ActivityIndicator, Animated, Modal } from 'react-native';
import { CheckCircle, XCircle } from 'lucide-react-native';

interface ScanStatusOverlayProps {
    status: 'processing' | 'success' | 'error';
    title?: string;
    message?: string;
}

export function ScanStatusOverlay({ status, title, message }: ScanStatusOverlayProps) {
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Reset animation values when status changes
        scaleAnim.setValue(0.8);
        opacityAnim.setValue(0);

        Animated.parallel([
            Animated.spring(scaleAnim, { toValue: 1, friction: 5, useNativeDriver: true }),
            Animated.timing(opacityAnim, { toValue: 1, duration: 200, useNativeDriver: true })
        ]).start();
    }, [status]);

    return (
        /* 👇 Wrapping in a transparent modal guarantees it sits on top of the camera and centers perfectly */
        <Modal
            transparent={true}
            visible={true}
            animationType="fade"
        >
            <View className="flex-1 bg-black/60 items-center justify-center px-6">
                <Animated.View
                    style={{ transform: [{ scale: scaleAnim }], opacity: opacityAnim }}
                    className="w-full bg-white rounded-2xl p-6 items-center shadow-xl"
                >
                    {status === 'processing' && (
                        <>
                            <ActivityIndicator size="large" color="#E31B23" className="mb-4" />
                            <Text className="text-xl font-bold text-gray-900 mb-2">Verifying Code...</Text>
                            <Text className="text-sm text-slate-600 text-center">Contacting HTU servers</Text>
                        </>
                    )}

                    {status === 'success' && (
                        <>
                            <View className="w-16 h-16 bg-green-100 rounded-full items-center justify-center mb-4">
                                <CheckCircle size={32} color="#16A34A" />
                            </View>
                            <Text className="text-xl font-bold text-gray-900 mb-2">{title}</Text>
                            <Text className="text-sm text-slate-600 text-center">{message}</Text>
                        </>
                    )}

                    {status === 'error' && (
                        <>
                            <View className="w-16 h-16 bg-red-100 rounded-full items-center justify-center mb-4">
                                <XCircle size={32} color="#DC2626" />
                            </View>
                            <Text className="text-xl font-bold text-gray-900 mb-2">{title}</Text>
                            <Text className="text-sm text-slate-600 text-center">{message}</Text>
                        </>
                    )}
                </Animated.View>
            </View>
        </Modal>
    );
}