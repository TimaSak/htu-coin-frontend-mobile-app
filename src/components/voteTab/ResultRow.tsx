import React, {useEffect, useRef} from "react";
import {Animated, Text, View} from "react-native";
import {Trophy} from "lucide-react-native";

export function ResultRow({ option, result, isWinner, isUserVote }: any) {
    const widthAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(widthAnim, {
            toValue: result?.percentage || 0,
            duration: 800,
            useNativeDriver: false,
        }).start();
    }, [result]);

    return (
        <View
            className={`p-4 rounded-lg border-2 ${
                isUserVote
                    ? 'bg-blue-50 border-blue-300'
                    : isWinner
                        ? 'bg-yellow-50 border-yellow-300'
                        : 'bg-white border-gray-200'
            }`}
        >
            <View className="flex-row items-center justify-between mb-1">
                <View className="flex-row flex-wrap items-center gap-x-2 gap-y-1 flex-1">
                    <Text className="font-bold text-gray-900 flex-shrink" numberOfLines={2}>
                        {option.name}
                    </Text>

                    {isWinner && (
                        <View className="flex-row items-center">
                            <Trophy size={16} color="#CA8A04" />
                        </View>
                    )}

                    {isUserVote && (
                        <View className="bg-blue-200 px-2 py-0.5 rounded">
                            <Text className="text-xs text-blue-800 font-medium">Your Vote</Text>
                        </View>
                    )}
                </View>

                <View className="flex-shrink-0 pl-1">
                    <Text className="text-lg font-mono font-bold text-[#E31B23]">
                        {result?.percentage || 0}%
                    </Text>
                </View>
            </View>

            <View className="h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                <Animated.View
                    style={{
                        width: widthAnim.interpolate({
                            inputRange: [0, 100],
                            outputRange: ['0%', '100%']
                        })
                    }}
                    className="h-full bg-[#E31B23] rounded-full"
                />
            </View>

            <Text className="text-sm text-slate-600">
                {result?.votes.toLocaleString() || 0} weighted votes
            </Text>
        </View>
    );
}