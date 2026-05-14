// src/components/authScreen/UniversityCredentialsEntry.tsx
import { ScrollView, Text, TextInput, TouchableOpacity, View, ActivityIndicator } from "react-native";
import React from "react";

interface CredentialsEntryProps {
    step: number;
    value: string;
    onChangeText: (text: string) => void;
    value1: string;
    onChangeText1: (text: string) => void;
    onPress: () => void;
    isRecoveryMode: boolean; // 👈 Add this flag to make it dynamic
}

export function UniversityCredentialsEntry({
                                               step,
                                               value,
                                               onChangeText,
                                               value1,
                                               onChangeText1,
                                               onPress,
                                               isRecoveryMode
                                           }: CredentialsEntryProps) {
    return (
        <>
            {step === 2 && (
                <ScrollView
                    className="flex-1 px-6 pt-6"
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Progress Bar Container */}
                    <View className="mb-8">
                        <View className="h-1 bg-gray-200 rounded-full w-full">
                            <View className="h-1 bg-[#E31B23] rounded-full" style={{ width: "33%" }} />
                        </View>
                        <Text className="text-sm text-slate-600 mt-2">Step 1 of 3</Text>
                    </View>

                    <Text className="text-3xl font-bold text-gray-900 mb-2">
                        {isRecoveryMode ? "Social Recovery" : "Verification"}
                    </Text>

                    <Text className="text-sm text-slate-600 mb-8 leading-5">
                        {isRecoveryMode
                            ? "Enter your University ID. Your designated Guardians will need to approve this request on-chain."
                            : "Enter your university credentials to begin verification."
                        }
                    </Text>

                    <View className="gap-6 mb-8">
                        <View>
                            <Text className="text-sm font-bold text-gray-900 mb-2">
                                University ID
                            </Text>
                            <TextInput
                                value={value}
                                onChangeText={onChangeText}
                                placeholder="Student: 2021xxxxx / Staff: Exxxxx"
                                placeholderTextColor="#94A3B8"
                                autoCapitalize="characters"
                                autoCorrect={false}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:border-[#E31B23]"
                            />
                        </View>

                        {/* 👈 Hide Activation code if recovering; show guardian status instead! */}
                        {!isRecoveryMode ? (
                            <View>
                                <Text className="text-sm font-bold text-gray-900 mb-2">
                                    One-Time Activation Code
                                </Text>
                                <TextInput
                                    value={value1}
                                    onChangeText={onChangeText1}
                                    placeholder="Enter code from email"
                                    placeholderTextColor="#94A3B8"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:border-[#E31B23]"
                                />
                            </View>
                        ) : (
                            <View className="p-4 bg-amber-50 border border-amber-200 rounded-xl mt-2 flex-row items-center gap-3 pb-7">
                                <ActivityIndicator size="small" color="#D97706" />
                                <View className="flex-1">
                                    <Text className="text-xs font-bold text-amber-800 uppercase tracking-wider">On-Chain Status</Text>
                                    <Text className="text-xs text-amber-700 mt-0.5 leading-4">
                                        Awaiting signature approval from 2 of your 3 pre-configured HTU Identity Guardians...
                                    </Text>
                                </View>
                            </View>
                        )}
                    </View>

                    <View className="mt-auto pb-8">
                        <TouchableOpacity
                            onPress={onPress}
                            activeOpacity={0.8}
                            className="w-full bg-[#E31B23] py-4 rounded-lg items-center"
                        >
                            <Text className="text-white font-bold text-base">
                                {isRecoveryMode ? "Simulate Guardian Approval" : "Continue"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            )}
        </>
    );
}