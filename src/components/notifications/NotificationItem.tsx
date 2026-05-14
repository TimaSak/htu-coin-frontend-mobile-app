import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Vote, Shield, Award, Settings, Trash2 } from 'lucide-react-native';

export interface Notification {
    id: string;
    title: string;
    message: string;
    time: string;
    isRead: boolean;
    type: 'vote' | 'access' | 'merit' | 'system';
}

interface NotificationItemProps {
    notification: Notification;
    onPress: () => void;
    onSwipeClose: () => void;
}

const getNotificationTypeConfig = (type: Notification['type']) => {
    switch (type) {
        case 'vote':
            return { icon: Vote, color: '#E31B23', bg: 'bg-red-50' };
        case 'access':
            return { icon: Shield, color: '#10B981', bg: 'bg-emerald-50' };
        case 'merit':
            return { icon: Award, color: '#F59E0B', bg: 'bg-amber-50' };
        case 'system':
            return { icon: Settings, color: '#64748B', bg: 'bg-slate-50' };
        default:
            return { icon: Settings, color: '#64748B', bg: 'bg-slate-50' };
    }
};

export function NotificationItem({ notification, onPress, onSwipeClose }: NotificationItemProps) {
    const { icon: Icon, color, bg } = getNotificationTypeConfig(notification.type);

    return (
        <View className="border-b border-slate-100 flex-row items-center bg-white">
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.7}
                className="ml-1 flex-1 flex-row items-start p-4 bg-white"
            >
                {/* Left Side Icon */}
                <View className={`p-2.5 rounded-full ${bg} mr-3`}>
                    <Icon size={25} color={color} />
                </View>

                {/* Middle Text Details */}
                <View className="flex-1">
                    <View className="flex-row justify-between items-center mb-1 mt-1.5">
                        <Text className="text-base font-semibold text-slate-900">
                            {notification.title}
                        </Text>
                        <Text className="text-xs text-slate-400">{notification.time}</Text>
                    </View>
                    <Text className="mt-1.5 text-sm text-slate-500 leading-5">
                        {notification.message}
                    </Text>
                </View>
            </TouchableOpacity>

            {/* Delete button */}
            <TouchableOpacity
                onPress={onSwipeClose}
                className="p-3"
                activeOpacity={0.5}
            >
                <Trash2 size={18} color="#94A3B8" />
            </TouchableOpacity>
        </View>
    );
}