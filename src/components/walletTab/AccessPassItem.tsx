import { View, Text } from "react-native";
import { DoorOpen } from "lucide-react-native";

interface AccessPassItemProps {
    title: string;
    status: 'active' | 'expired' | 'restricted';
    lastUsed: string;
}

export function AccessPassItem({ title, status, lastUsed }: AccessPassItemProps) {

    const isActive = status === 'active';
    const isRestricted = status === 'restricted';

    const iconColor = isActive ? '#16A34A' : (isRestricted ? '#DC2626' : '#9CA3AF');
    const dotColor = isActive ? 'bg-green-500' : (isRestricted ? 'bg-red-500' : 'bg-gray-400');

    return (
        <View className="w-full flex-row items-center p-4 bg-white border border-gray-200 rounded-lg">
            <DoorOpen className="mr-5" size={30} color={iconColor} />
            <View className="flex-1 gap-1">
                <View className="flex-row items-center gap-2 mb-1">
                    <Text className="font-bold text-gray-900 text-base">{title}</Text>
                    <View className={`w-2 h-2 rounded-full ${dotColor}`} />
                </View>
                <Text className="text-sm text-slate-600 pl-2">Last used: {lastUsed}</Text>

                {status === 'restricted' && (
                    <Text className="text-xs text-red-600 mt-1 pt-1 font-medium pl-2">
                        Restricted Access - Approval Required
                    </Text>
                )}
            </View>
        </View>
    );
}