import React from 'react';
import { View, Text, TouchableOpacity, Modal, Pressable, Animated } from 'react-native';
import { PixelIcon } from '@/src/assets/PixelIcon';

export function ConfirmationModal({
                                      voteWeight,
                                      onConfirm,
                                      onCancel,
                                  }: {
    voteWeight: number;
    onConfirm: () => void;
    onCancel: () => void;
}) {
    return (
        <Modal transparent animationType="slide" onRequestClose={onCancel}>
            <Pressable className="flex-1 bg-black/50 justify-end" onPress={onCancel}>
                <Pressable
                    className="bg-white rounded-t-3xl w-full p-6 pt-4 pb-8"
                    onPress={(e) => e.stopPropagation()}
                >
                    <View className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6" />

                    <View className="items-center mb-6">
                        <View className="w-16 h-16 bg-gray-100 rounded-full items-center justify-center mb-4">
                            <PixelIcon type="checkmark" size={32} color="#E31B23" />
                        </View>
                        <Text className="text-xl font-bold text-gray-900 mb-2 text-center">
                            Sign Vote with Secure Enclave
                        </Text>
                        <Text className="text-sm text-slate-600 text-center leading-5 px-4">
                            Your vote is <Text className="font-bold text-gray-900">anonymous</Text>, but your eligibility is cryptographically signed.
                        </Text>
                    </View>

                    <View className="bg-red-50 border border-[#E31B23] rounded-lg p-4 mb-6">
                        <Text className="text-sm text-gray-900">
                            <Text className="font-bold">Vote Weight:</Text> <Text className="font-mono text-[#E31B23]">{voteWeight}×</Text>
                        </Text>
                        <Text className="text-xs text-slate-600 mt-2 leading-4">
                            This vote will be recorded on Polygon blockchain and cannot be changed.
                        </Text>
                    </View>

                    <View className="gap-3">
                        <TouchableOpacity
                            onPress={onConfirm}
                            className="w-full bg-[#E31B23] py-4 rounded-lg items-center"
                        >
                            <Text className="text-white font-bold text-base">Confirm</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={onCancel}
                            className="w-full bg-white border-2 border-gray-200 py-3.5 rounded-lg items-center"
                        >
                            <Text className="text-gray-900 font-bold text-base">Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Pressable>
        </Modal>
    );
}