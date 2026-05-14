import {Animated, Text, TouchableOpacity, View} from "react-native";
import React, {useEffect, useRef} from "react";
import {ChevronDown} from "lucide-react-native";

interface DataCategoryProps {
    id: string;
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    isExpanded: boolean;
    onToggle: () => void;
    children: React.ReactNode;
}

export function DataCategory({icon, title, subtitle, isExpanded, onToggle, children}: DataCategoryProps) {
    const rotateAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(rotateAnim, {
            toValue: isExpanded ? 1 : 0,
            duration: 200,
            useNativeDriver: true,
        }).start();
    }, [isExpanded]);

    const chevronRotation = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    });

    return (
        <View className=" bg-white border border-gray-200 rounded-lg overflow-hidden">
            <TouchableOpacity
                onPress={onToggle}
                activeOpacity={0.7}
                className="w-full p-4 flex-row items-center gap-3 bg-white"
            >
                <View className="flex-shrink-0">{icon}</View>
                <View className="flex-1 pr-2">
                    <Text className="font-bold text-gray-900">{title}</Text>
                    <Text className="text-sm text-slate-600">{subtitle}</Text>
                </View>
                <Animated.View style={{transform: [{rotate: chevronRotation}]}}>
                    <ChevronDown size={20} color="#94A3B8"/>
                </Animated.View>
            </TouchableOpacity>

            {isExpanded && (
                <View className="px-4 pb-4 border-t border-gray-200 bg-gray-50">
                    {children}
                </View>
            )}
        </View>
    );
}
