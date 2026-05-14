import React, { useState, useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { CameraPermission } from "@/src/components/scanQRCode/CameraPermission";
import { Header } from "@/src/components/scanQRCode/Header";
import { ScanningFrame } from "@/src/components/scanQRCode/ScanningFrame";
import { ScanStatusOverlay } from "@/src/components/scanQRCode/ScanStatusOverlay";
import { ScanQRService, ScanResult } from "@/src/services/student/ScanQRService";

type ScanState = 'scanning' | 'processing' | 'success' | 'error';

interface ScanQrScreenProps {
    onBack: () => void;
}

export function ScanQrScreen({ onBack }: ScanQrScreenProps) {
    const laserAnim = useRef(new Animated.Value(0)).current;

    const [permission, requestPermission] = useCameraPermissions();
    const [scanState, setScanState] = useState<ScanState>('scanning');
    const [scanResult, setScanResult] = useState<ScanResult | null>(null);

    // Setup the infinite looping laser animation
    useEffect(() => {
        Animated.loop(
            Animated.timing(laserAnim, {
                toValue: 1,
                duration: 2000,
                useNativeDriver: false,
            })
        ).start();
    }, [laserAnim]);

    const laserTop = laserAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '100%'],
    });

    const handleBarcodeScanned = async ({ type, data }: { type: string; data: string }) => {
        // Prevent multiple fires if we are already processing a code
        if (scanState !== 'scanning') return;

        // 1. Instantly show the loading UI
        setScanState('processing');

        // 2. Await the response from the mock backend service
        const result = await ScanQRService.processQRCode(data);

        // 3. Update the UI with the result (success or error)
        setScanResult(result);
        setScanState(result.success ? 'success' : 'error');

        // 4. Reset back to the scanning camera after 3.5 seconds
        setTimeout(() => {
            setScanState('scanning');
            setScanResult(null);
        }, 3500);
    };

    if (!permission) {
        return (
            <View className="flex-1 bg-black items-center justify-center">
                <ActivityIndicator size="large" color="#E31B23" />
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View className="flex-1 bg-black">
                <Header onPress={onBack}/>
                <CameraPermission onRequest={requestPermission}/>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-black relative overflow-hidden">

            {/* Native Camera View */}
            <View style={StyleSheet.absoluteFillObject}>
                <CameraView
                    style={StyleSheet.absoluteFill}
                    facing="back"
                    barcodeScannerSettings={{
                        barcodeTypes: ["qr"],
                    }}
                    // Disable the scanner hardware completely if we aren't in the 'scanning' state
                    onBarcodeScanned={scanState === 'scanning' ? handleBarcodeScanned : undefined}
                />
            </View>

            {/* Header overlay */}
            <Header onPress={onBack}/>

            {/* Only show the red laser box if we are actively scanning */}
            {scanState === 'scanning' && (
                <ScanningFrame
                    callbackfn={(_: unknown, i: number) => (
                        <View key={i} style={{ width: '33.33%', height: '33.33%' }}
                              className="border border-gray-500/30" />
                    )}
                    top={laserTop}
                />
            )}

            {/* Dynamic Result Overlays */}
            {scanState !== 'scanning' && (

                    <ScanStatusOverlay
                        status={scanState}
                        title={scanResult?.title}
                        message={scanResult?.message}
                    />
            )}

        </View>
    );
}