import React, {useState, useRef, useEffect} from 'react';
import {ScrollView, View, Animated, ActivityIndicator} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {StudentHomeHeader} from "@/src/components/homeTab/StudentHomeHeader";
import {HomeTabService} from "@/src/services/student/HomeTabService";
import {StudentDigitalCard} from "@/src/components/homeTab/StudentDigitalCard";
import {RecentActivity} from "@/src/components/homeTab/RecentActivity";
import {QuickActions} from "@/src/components/homeTab/QuickActions";
import {NavigationProp} from "@react-navigation/native";

type QuickAction = 'share' | 'scan' | 'data';

interface HomeTabProps {
    onQuickAction: (action: QuickAction) => void;
    navigation: NavigationProp<any>;
}

export function HomeTab({ onQuickAction, navigation }: HomeTabProps) {
    const [isFlipped, setIsFlipped] = useState(false);
    const flipAnimation = useRef(new Animated.Value(0)).current;

    const [homeData, setHomeData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            const data = await HomeTabService.getStudentHomeData();
            setHomeData(data);
            setIsLoading(false);
        };
        loadData();
    }, []);

    const flipCard = () => {
        Animated.timing(flipAnimation, {
            toValue: isFlipped ? 0 : 1,
            duration: 600,
            useNativeDriver: true,
        }).start();
        setIsFlipped(!isFlipped);
    };

    const frontInterpolate = flipAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    });

    const backInterpolate = flipAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: ['180deg', '360deg'],
    });

    if (isLoading || !homeData) {
        return (
            <View className="flex-1 bg-white items-center justify-center">
                <ActivityIndicator size="large" color="#E31B23"/>
            </View>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-white" edges={['top']}>
            <ScrollView
                className="flex-1"
                contentContainerStyle={{
                    paddingLeft: 24,   // px-6
                    paddingRight: 24,  // px-6
                    paddingTop: 24,    // pt-6
                    paddingBottom: 40, // pb-10
                    flexGrow: 1,
                }}
                showsVerticalScrollIndicator={false}
            >

                {/* Header */}
                <StudentHomeHeader
                    firstName={homeData.user.firstName}
                    subtitle={`${homeData.user.major} • Year ${homeData.user.year}`}
                    isVerified={homeData.user.isVerified}

                    // 3. Just use 'navigation' directly here instead of 'props.navigation'
                    onNotificationPress={() => navigation.navigate('NotificationsScreen')}
                />

                {/* Digital ID Card */}
                <StudentDigitalCard
                    onPress={flipCard}
                    frontRotateY={frontInterpolate}
                    backRotateY={backInterpolate}
                    fullName={homeData.user.fullName}
                    major={homeData.user.major}
                    studentId={homeData.identity.studentId}
                    did={homeData.identity.did}
                    avatarUrl={homeData.user.avatarUrl}
                    qrPayload={homeData.user.qrPayload}
                />

                {/* Quick Actions */}
                <QuickActions
                    onAction={(screenName) => navigation.navigate(screenName)}
                />
                {/* Recent Activity */}
                <View className=" flex-1 mt-2 ">
                    <RecentActivity activities={homeData.recentActivity}/>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}







