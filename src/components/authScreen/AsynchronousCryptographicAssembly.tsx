// src/components/authScreen/AsynchronousCryptographicAssembly.tsx
import React from "react";
import { View } from "react-native";
import { MintingAnimation } from "@/src/components/authScreen/MintingAnimation";

interface AsynchronousCryptographicAssemblyProps {
    step: number;
    onComplete: () => void;
    isRecoveryMode: boolean;
    universityId: string; // 👈 Add this line to declare the missing prop
}

export function AsynchronousCryptographicAssembly({
                                                      step,
                                                      onComplete,
                                                      isRecoveryMode,
                                                      universityId // 👈 Destructure it here
                                                  }: AsynchronousCryptographicAssemblyProps) {
    return (
        <>
            {step === 4 && (
                <View className="flex-1 items-center justify-center px-6">
                    <MintingAnimation
                        onComplete={onComplete}
                        isRecoveryMode={isRecoveryMode}
                        universityId={universityId}
                    />
                </View>
            )}
        </>
    );
}