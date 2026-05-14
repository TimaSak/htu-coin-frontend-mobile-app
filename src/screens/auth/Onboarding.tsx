// src/screens/auth/Onboarding.tsx
import React, { useState, useRef, useEffect } from 'react';
import { Animated, ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LandingDisplay } from "@/src/components/authScreen/LandingDisplay";
import { UniversityCredentialsEntry } from "@/src/components/authScreen/UniversityCredentialsEntry";
import { EvclaveHardwareBiometrics } from "@/src/components/authScreen/EvclaveHardwareBiometrics";
import { AsynchronousCryptographicAssembly } from "@/src/components/authScreen/AsynchronousCryptographicAssembly";
import { AuthService, UserMode } from "@/src/services/auth/AuthService";

interface OnboardingProps {
    onComplete: (mode: UserMode) => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
    const [step, setStep] = useState(1);
    const [universityId, setUniversityId] = useState('');
    const [activationCode, setActivationCode] = useState('');
    const [isRecoveryMode, setIsRecoveryMode] = useState(false);

    // Operational and handling flags
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isStep1Error, setIsStep1Error] = useState(false);
    const [isBiometricError, setIsBiometricError] = useState(false);

    const fadeAnim = useRef(new Animated.Value(1)).current;

    // Check node connectivity on initial startup boot
    useEffect(() => {
        const verifyNetwork = async () => {
            const status = await AuthService.pingNodeRegistry();
            if (!status.success) {
                setIsStep1Error(true);
            }
        };
        verifyNetwork();
    }, []);

    const transitionToStep = (nextStep: number) => {
        Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start(() => {
            setStep(nextStep);
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }).start();
        });
    };

    const handleCreateID = () => {
        setIsStep1Error(false);
        setIsRecoveryMode(false);
        transitionToStep(2);
    };

    const handleRecoverAccount = () => {
        setIsStep1Error(false);
        setIsRecoveryMode(true);
        transitionToStep(2);
    };

    // Handles Step 2 form submission using the async backend mock architecture
    const handleVerifyCredentialsStep = async () => {
        if (!universityId.trim()) return;
        setIsSubmitting(true);

        try {
            if (isRecoveryMode) {
                // Poll/verify Guardian state progress signatures
                const res = await AuthService.checkGuardianApprovalProgress(universityId);
                if (res.isFullyApproved) {
                    transitionToStep(3); // On-chain approvals verify; move to biometrics lock setup
                } else {
                    setIsStep1Error(true); // Signal failure path
                }
            } else {
                // Standard Registration verification flow
                const res = await AuthService.verifyUniversityCredentials(universityId, activationCode);
                if (res.success) {
                    transitionToStep(3);
                } else {
                    // Force state back to step 1 to display error banner warning
                    setIsStep1Error(true);
                    transitionToStep(1);
                }
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleBiometricsComplete = () => {
        transitionToStep(4);
    };

    const handleFinalAssemblyComplete = () => {
        const mode: UserMode = universityId.trim().toUpperCase().startsWith('E') ? 'employee' : 'student';
        onComplete(mode);
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            {isSubmitting && (
                <View className="absolute inset-0 bg-white/60 items-center justify-center z-50">
                    <ActivityIndicator size="large" color="#E31B23" />
                </View>
            )}

            <Animated.View style={[{ flex: 1, opacity: fadeAnim }]}>

                {/* STEP 1: Landing Display */}
                <LandingDisplay
                    step={step}
                    onPressCreate={handleCreateID}
                    onPressRecover={handleRecoverAccount}
                    hasError={isStep1Error}
                    onDismissError={() => setIsStep1Error(false)}
                />

                {/* STEP 2: University Credentials Entry */}
                <UniversityCredentialsEntry
                    step={step}
                    value={universityId}
                    onChangeText={setUniversityId}
                    value1={activationCode}
                    onChangeText1={setActivationCode}
                    onPress={handleVerifyCredentialsStep}
                    isRecoveryMode={isRecoveryMode}
                />

                {/* STEP 3: Secure Hardware Local Authorization */}
                <EvclaveHardwareBiometrics
                    step={step}
                    onSuccess={handleBiometricsComplete}
                    isRecoveryMode={isRecoveryMode}
                    hasError={isBiometricError}
                    setHasError={setIsBiometricError}
                />

                {/* STEP 4: Asynchronous Ledger Connection */}
                <AsynchronousCryptographicAssembly
                    step={step}
                    onComplete={handleFinalAssemblyComplete}
                    isRecoveryMode={isRecoveryMode}
                    universityId={universityId} // Pass down parameter for targeted mining checks
                />

            </Animated.View>
        </SafeAreaView>
    );
}