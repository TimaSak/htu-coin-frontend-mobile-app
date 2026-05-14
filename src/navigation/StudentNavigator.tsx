// src/navigation/StudentNavigator.tsx
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationProp} from '@react-navigation/native';

// Import Lucide icons to match Figma
import {Home, Wallet, Vote, Radio, User} from 'lucide-react-native';

import {HomeTab} from '@/src/screens/student/HomeTab';
import {WalletTab} from '@/src/screens/student/WalletTab';
import {VoteTab} from '@/src/screens/student/VoteTab';
import {ProfileTab} from '@/src/screens/student/ProfileTab';
import {AccessTab} from '@/src/screens/student/AccessTab';

import {ShareIdScreen} from '@/src/screens/student/ShareIdScreen';
import {DataScreen} from '@/src/screens/student/DataScreen';
import {ScanQrScreen} from '@/src/screens/student/ScanQrScreen';
import {NotificationsScreen} from "@/src/screens/student/NotificationsScreen";

import {BallotView} from "@/src/components/voteTab/BallotView";
import {ResultsView} from "@/src/components/voteTab/ResultsView";
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

type QuickAction = 'share' | 'scan' | 'data';

function StudentTabs({navigation}: { navigation: NavigationProp<any> }) {

    const insets = useSafeAreaInsets();

    const handleQuickAction = (action: QuickAction) => {
        if (action === 'share') {
            navigation.navigate('ShareId');
        } else if (action === 'data') {
            navigation.navigate('MyData');
        } else if (action === 'scan') {
            navigation.navigate('ScanQr');
        }
    };

    return (
        <Tab.Navigator
            screenOptions={({route}) => ({
                headerShown: false,
                tabBarActiveTintColor: '#E31B23',     // Figma brand red
                tabBarInactiveTintColor: '#475569',   // Figma text-slate-600
                tabBarStyle: {
                    backgroundColor: '#ffffff',
                    borderTopWidth: 1,
                    borderTopColor: '#e2e8f0', // border-gray-200
                    paddingTop: 8,
                    paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
                    height: 56 + (insets.bottom > 0 ? insets.bottom : 8),
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '500',
                },
                tabBarIcon: ({color, size}) => {
                    const iconProps = {size: 24, color}; // Force to w-6 h-6 standard size (24px)

                    switch (route.name) {
                        case 'Home':
                            return <Home {...iconProps} />;
                        case 'Wallet':
                            return <Wallet {...iconProps} />;
                        case 'Vote':
                            return <Vote {...iconProps} />;
                        case 'Access':
                            return <Radio {...iconProps} />;
                        case 'Profile':
                            return <User {...iconProps} />;
                        default:
                            return null;
                    }
                },
            })}
        >
            <Tab.Screen name="Home">
                {(props) => <HomeTab {...props} onQuickAction={handleQuickAction}/>}
            </Tab.Screen>

            <Tab.Screen name="Wallet" component={WalletTab}/>

            <Tab.Screen name="Vote">
                {(props) => <VoteTab {...props} />}
            </Tab.Screen>

            <Tab.Screen name="Access" component={AccessTab}/>
            <Tab.Screen name="Profile" component={ProfileTab}/>
        </Tab.Navigator>
    );
}

export default function StudentNavigator() {
    return (
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name="TabsBase" component={StudentTabs}/>

            <Stack.Screen name="ShareId" options={{presentation: 'modal'}}>
                {({navigation}: { navigation: NavigationProp<any> }) => (
                    <ShareIdScreen onBack={() => navigation.goBack()}/>
                )}
            </Stack.Screen>

            <Stack.Screen name="MyData">
                {({navigation}: { navigation: NavigationProp<any> }) => (
                    <DataScreen onBack={() => navigation.goBack()}/>
                )}
            </Stack.Screen>

            <Stack.Screen name="ScanQr">
                {({navigation}: { navigation: NavigationProp<any> }) => (
                    <ScanQrScreen onBack={() => navigation.goBack()}/>
                )}
            </Stack.Screen>

            <Stack.Screen name="NotificationsScreen">
                {({navigation}: { navigation: NavigationProp<any> }) => (
                    <NotificationsScreen onBack={() => navigation.goBack()}/>
                )}
            </Stack.Screen>

            <Stack.Screen name="BallotView">
                {({navigation}: { navigation: NavigationProp<any> }) => (
                    <BallotView onBack={() => navigation.goBack()}/>
                )}
            </Stack.Screen>

            <Stack.Screen name="ResultsView">
                {({navigation}: { navigation: NavigationProp<any> }) => (
                    <ResultsView onBack={() => navigation.goBack()}/>
                )}
            </Stack.Screen>
        </Stack.Navigator>
    );
}
