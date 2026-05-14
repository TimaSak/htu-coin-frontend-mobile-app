// src/screens/shared/NotificationsScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, ScrollView, ActivityIndicator } from 'react-native';
import { NotificationHeader } from "@/src/components/notifications/NotificationHeader";
import { NotificationItem } from "@/src/components/notifications/NotificationItem";
import { EmptyNotifications } from "@/src/components/notifications/EmptyNotifications";
// 👇 Import the Service and Type
import { NotificationService, Notification } from "@/src/services/student/NotificationService";

interface NotificationsScreenProps {
    onBack: () => void;
}

export function NotificationsScreen({ onBack }: NotificationsScreenProps) {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // 1. Fetch live notifications on mount
    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const data = await NotificationService.getNotifications();
                setNotifications(data);
            } catch (error) {
                console.error("Failed to load notifications", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchNotifications();
    }, []);

    // 2. Dynamically trigger backend marking as read
    const handleTapNotification = async (id: string) => {
        // Optimistic UI Update for instant visual feedback
        setNotifications(prev =>
            prev.map(notif => notif.id === id ? { ...notif, isRead: true } : notif)
        );

        // Sync with background database service
        await NotificationService.markAsRead(id);
    };

    // 3. Dynamically trigger backend dismiss
    const handleDismissNotification = async (id: string) => {
        // Optimistic UI Update
        setNotifications(prev => prev.filter(notif => notif.id !== id));

        // Sync with background database service
        await NotificationService.deleteNotification(id);
    };

    // Keep unread notifications at the top of the list
    const sortedNotifications = [...notifications].sort((a, b) => {
        if (a.isRead === b.isRead) return 0;
        return a.isRead ? 1 : -1;
    });

    return (
        <View className="flex-1 w-full h-full bg-white">
            <NotificationHeader onBack={onBack} />

            {isLoading ? (
                // Loading spinner overlay
                <View className="flex-1 items-center justify-center">
                    <ActivityIndicator size="large" color="#E31B23" />
                </View>
            ) : (
                <ScrollView
                    className="flex-1"
                    contentContainerStyle={{ flexGrow: 1 }}
                    showsVerticalScrollIndicator={false}
                >
                    {sortedNotifications.length > 0 ? (
                        <View className="pt-2 pb-8 w-full">
                            {sortedNotifications.map((notif) => (
                                <NotificationItem
                                    key={notif.id}
                                    notification={notif}
                                    onPress={() => handleTapNotification(notif.id)}
                                    onSwipeClose={() => handleDismissNotification(notif.id)}
                                />
                            ))}
                        </View>
                    ) : (
                        <EmptyNotifications />
                    )}
                </ScrollView>
            )}
        </View>
    );
}