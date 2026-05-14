// src/components/auth/RecentActivity.tsx
import React from 'react';
import {View, Text, ScrollView} from 'react-native';
import {PixelIcon} from "@/src/assets/PixelIcon"; // Adjust path if needed

// 1. Define the type for the data coming from the Service
export interface ActivityItemData {
    id: string;
    icon: 'book' | 'coin' | 'door' | 'hand' | 'trophy' | 'group' | 'checkmark' | 'grade';
    color: string;
    text: string;
    time: string;
}

// 2. Define the props for the component
interface StudentRecentActivityProps {
    activities: ActivityItemData[];
}

export function RecentActivity({activities}: StudentRecentActivityProps) {
    return (
        <View>
            <Text className="text-lg font-bold text-gray-900 mb-4">Recent Activity</Text>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ gap: 16, paddingBottom: 24, width: '100%'}}
            >
                {/* 3. Dynamically map through the data */}
                {activities.map((activity) => (
                    <ActivityItem
                        key={activity.id}
                        icon={<PixelIcon type={activity.icon} size={30} color={activity.color}/>}
                        text={activity.text}
                        time={activity.time}
                    />
                ))}
            </ScrollView>
        </View>
    );
}

function ActivityItem({icon, text, time}: { icon: React.ReactNode; text: string; time: string }) {
    return (
        // 1. Removed `gap-3` from here
        <View className="flex-row items-start p-4 bg-white border border-gray-200 rounded-lg">

            {/* 2. Added `mr-3` directly to the icon wrapper instead */}
            <View className="flex-shrink-0 mr-3">{icon}</View>

            <View className="flex-1 pr-2">
                <Text className="text-sm text-gray-900 leading-5 flex-wrap">{text}</Text>
                <Text className="text-xs text-slate-500 mt-1">{time}</Text>
            </View>
        </View>
    );
}