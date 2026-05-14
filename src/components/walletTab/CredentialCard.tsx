import React from "react";
import {TouchableOpacity, View, Text} from "react-native";
import {Award} from "lucide-react-native";

interface CredentialCardProps {
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    borderColor: string;
    isPremium?: boolean;
    onClick: () => void;
}

export function CredentialCard({ title, subtitle, icon, borderColor, isPremium, onClick }: CredentialCardProps) {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onClick}
            className={`w-full p-6 border-2 ${borderColor} rounded-lg ${
                isPremium ? 'bg-yellow-50' : 'bg-white'
            }`}
        >
            <View className="flex-row items-start gap-4">
                <View className="flex-shrink-0">{icon}</View>
                <View className="flex-1 pr-2">
                    <Text className="font-bold text-gray-900 mb-1">{title}</Text>
                    <Text className="text-sm text-slate-600">{subtitle}</Text>
                </View>
                {isPremium && (
                    <View className="flex-shrink-0">
                        <Award size={20} color="#CA8A04" />
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
}