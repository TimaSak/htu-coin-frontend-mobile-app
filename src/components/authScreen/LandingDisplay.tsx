// src/components/authScreen/LandingDisplay.tsx
import { Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { HTUCoinLogo } from "@/src/assets/HTUCoinLogo";
import { AlertCircle, X } from "lucide-react-native";

interface LandingDisplayProps {
    step: number;
    onPressCreate: () => void;
    onPressRecover: () => void;
    hasError?: boolean;          // 👇 Error toggles
    onDismissError?: () => void; // 👇 Error toggles
}

export function LandingDisplay({ step, onPressCreate, onPressRecover, hasError, onDismissError }: LandingDisplayProps) {
    if (step !== 1) return null;

    return (
        <View className="flex-1 items-center justify-center px-6 position-relative">

            {/* 👇 Step 1 Failure Banner Notice */}
            {hasError && (
                <View className="absolute top-4 left-6 right-6 p-4 bg-red-50 border border-red-200 rounded-xl flex-row items-start gap-3 z-50 animate-fade-in">
                    <AlertCircle size={20} color="#EF4444" className="mt-0.5" />
                    <View className="flex-1">
                        <Text className="text-sm font-bold text-red-900">Connection Failed</Text>
                        <Text className="text-xs text-red-700 mt-1 leading-4">
                            Unable to establish secure cryptographic handshake with HTU Node Registry. Please check your network and try again.
                        </Text>
                    </View>
                    {onDismissError && (
                        <TouchableOpacity onPress={onDismissError} className="p-1">
                            <X size={16} color="#94A3B8" />
                        </TouchableOpacity>
                    )}
                </View>
            )}

            <View className="mb-12">
                <HTUCoinLogo size={120} />
            </View>

            <Text className="text-4xl font-bold text-gray-900 mb-4 text-center">
                Future Starts Here.
            </Text>

            <Text className="text-lg text-slate-600 text-center mb-16 max-w-sm leading-6">
                Your academic identity, secured on the blockchain.
            </Text>

            <View className="w-full max-w-sm gap-4">
                <TouchableOpacity
                    onPress={onPressCreate}
                    activeOpacity={0.8}
                    className="w-full bg-[#E31B23] py-4 rounded-lg items-center mb-3"
                >
                    <Text className="text-white font-bold text-base">Create HTU ID</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={onPressRecover}
                    activeOpacity={0.8}
                    className="w-full bg-white border-2 border-[#E31B23] py-4 rounded-lg items-center"
                >
                    <Text className="text-[#E31B23] font-bold text-base">Recover Account</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}