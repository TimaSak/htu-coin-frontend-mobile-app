import React, { useRef } from "react";
import {
    Modal,
    Pressable,
    Text,
    View,
    TouchableOpacity,
    Linking,
    Animated,
    PanResponder
} from "react-native";
import { ExternalLink } from "lucide-react-native";
import { PixelIcon } from "@/src/assets/PixelIcon";
import { Credential } from "@/src/services/student/WalletTabService";

interface CredentialModalProps {
    credential: Credential;
    onClose: () => void;
}

export function CredentialModal({ credential, onClose }: CredentialModalProps) {
    // 1. Set up the animated value to track vertical movement
    const panY = useRef(new Animated.Value(0)).current;

    // 2. Configure the gesture handler (PanResponder)
    const panResponder = useRef(
        PanResponder.create({
            // Only take over the gesture if the user drags down by at least 10px
            // This prevents the drag from overriding standard button taps inside the card
            onMoveShouldSetPanResponder: (_, gestureState) => {
                return gestureState.dy > 10;
            },
            onPanResponderMove: (_, gestureState) => {
                // Only allow dragging downwards (prevent dragging up into the screen)
                if (gestureState.dy > 0) {
                    panY.setValue(gestureState.dy);
                }
            },
            onPanResponderRelease: (_, gestureState) => {
                // If dragged down more than 150px OR swiped down fast, close the modal
                if (gestureState.dy > 150 || gestureState.vy > 1.5) {
                    Animated.timing(panY, {
                        toValue: 800, // Push completely off screen
                        duration: 200,
                        useNativeDriver: true,
                    }).start(onClose);
                } else {
                    // Otherwise, snap back to the original position
                    Animated.spring(panY, {
                        toValue: 0,
                        useNativeDriver: true,
                    }).start();
                }
            },
        })
    ).current;

    return (
        <Modal
            transparent={true}
            visible={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <Pressable
                className="flex-1 bg-black/50 justify-end"
                onPress={onClose}
            >
                {/* 3. Wrap your existing card inside the Animated View */}
                <Animated.View
                    style={{ transform: [{ translateY: panY }] }}
                    {...panResponder.panHandlers}
                >
                    <Pressable
                        className="bg-white rounded-t-3xl w-full p-6 pt-4"
                        onPress={(e) => e.stopPropagation()}
                    >
                        <View className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6" />

                        <View className="items-center mb-6">
                            <PixelIcon type="trophy" size={64} color="#E31B23" />
                        </View>

                        <Text className="text-2xl font-bold text-gray-900 mb-6 text-center">
                            {credential.title}
                        </Text>

                        <View className="gap-4 mb-2">
                            <View className="ml-2 gap-1">
                                <InfoRow label="Issued By" value={credential.details.issuer} />
                                <InfoRow label="Date" value={credential.details.date} />
                                <InfoRow label="Network" value={credential.details.network} />
                                <InfoRow label="Transaction Hash" value={credential.details.hash} />
                            </View>
                        </View>

                        <TouchableOpacity
                            activeOpacity={0.7}
                            onPress={() => Linking.openURL(credential.details.explorerUrl)}
                            className="w-full bg-white border-2 border-[#E31B23] rounded-lg flex-row items-center justify-center p-4 "
                        >
                            <ExternalLink className="mr-1.5" size={18} color="#E31B23" />
                            <Text className="text-[#E31B23] font-bold text-base">View on Blockchain Explorer</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            activeOpacity={0.7}
                            onPress={onClose}
                            className="w-full py-4 items-center"
                        >
                            <Text className="text-slate-600 font-bold text-base">Close</Text>
                        </TouchableOpacity>
                    </Pressable>
                </Animated.View>
            </Pressable>
        </Modal>
    );
}

function InfoRow({ label, value }: { label: string; value: string }) {
    return (
        <View className="mb-4">
            <Text className="text-sm font-bold text-gray-900 mb-1">{label}</Text>
            <Text className="text-sm text-slate-600">{value}</Text>
        </View>
    );
}