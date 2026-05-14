import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, View, Animated, ActivityIndicator} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {EmployeeHomeHeader} from "@/src/components/homeTab/EmployeeHomeHeader";

import {HomeTabService} from "@/src/services/employee/HomeTabService";
import {NavigationProp} from "@react-navigation/native";
import {EmployeeDigitalCard} from "@/src/components/homeTab/EmployeeDigitalCard";
import {QuickActions} from "@/src/components/homeTab/QuickActions";
import {RecentActivity} from "@/src/components/homeTab/RecentActivity";

type QuickAction = 'scan' | 'data';

interface HomeTabProps {
    onQuickAction: (action: QuickAction) => void;
    navigation: NavigationProp<any>;
}

export function HomeTab({onQuickAction, navigation}: HomeTabProps) {

    const [isFlipped, setIsFlipped] = useState(false);
    const flipAnimation = useRef(new Animated.Value(0)).current;

    const [homeData, setHomeData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            const data = await HomeTabService.getEmployeeHomeData();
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

                <EmployeeHomeHeader
                    title={homeData.user.title}
                    firstName={homeData.user.firstName}
                    subtitle={homeData.user.subtitle}
                    onNotificationPress={() => navigation.navigate('NotificationsScreen')}/>


                <EmployeeDigitalCard
                    onPress={flipCard}
                    frontRotateY={frontInterpolate}
                    backRotateY={backInterpolate}
                    fullName={homeData.user.fullName}
                    position={homeData.user.position}
                    employeeId={homeData.identity.employeeId}
                    did={homeData.identity.did}
                    avatarUrl={homeData.user.avatarUrl}
                    qrPayload={homeData.user.qrPayload}
                />


                <QuickActions
                    actions={['scan', 'data']}
                    navigationMap={{
                        scan: 'ScanQr',
                        data: 'MyData'
                    }}
                    onAction={(screenName) => navigation.navigate(screenName)}
                />

                <View className=" flex-1 mt-2 ">
                    <RecentActivity activities={homeData.recentActivity}/>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

