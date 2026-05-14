import React, { useState, useEffect } from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import { Vibration } from 'react-native';
import { IdleState } from "@/src/components/accessTab/IdleState";
import { DetectedState } from "@/src/components/accessTab/DetectedState";
import { SuccessState } from "@/src/components/accessTab/SuccessState";
import { DeniedState } from "@/src/components/accessTab/DeniedState";
import { AccessTabService, GateInfo } from "@/src/services/employee/AccessTabService";
type AccessState = 'idle' | 'detected' | 'success' | 'denied';

export function AccessTab() {
    const [state, setState] = useState<AccessState>('idle');
    const [isProcessing, setIsProcessing] = useState(false);

    // State to hold the data from the backend
    const [currentGate, setCurrentGate] = useState<GateInfo | null>(null);
    const [accessMessage, setAccessMessage] = useState('');

    // 1. Idle -> Scanning for gates
    useEffect(() => {
        let isMounted = true;

        const scanForGates = async () => {
            if (state === 'idle') {
                const gate = await AccessTabService.detectNearbyGate();
                if (isMounted) {
                    setCurrentGate(gate);
                    setState('detected');
                    Vibration.vibrate(50); // Small buzz to let user know phone found a gate
                }
            }
        };

        scanForGates();
        return () => { isMounted = false; };
    }, [state]);

    // 2. User taps the big red button
    const handleTap = async () => {
        if (state === 'detected' && currentGate && !isProcessing) {
            setIsProcessing(true);
            Vibration.vibrate(50);

            // Ask the backend for permission
            const result = await AccessTabService.requestAccess(currentGate.id);

            setAccessMessage(result.message);
            setIsProcessing(false);

            // Switch to the correct result screen
            if (result.granted) {
                setState('success');
            } else {
                setState('denied');
            }

            // Go back to idle after 3.5 seconds
            setTimeout(() => {
                setState('idle');
                setCurrentGate(null);
            }, 3500);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white items-center justify-center mt-10">
            {state === 'idle' && <IdleState />}

            {state === 'detected' && currentGate && (
                <DetectedState
                    onTap={handleTap}
                    gateName={currentGate.name}
                    isProcessing={isProcessing}
                />
            )}

            {state === 'success' && <SuccessState message={accessMessage} />}

            {state === 'denied' && <DeniedState message={accessMessage} />}
        </SafeAreaView>
    );
}