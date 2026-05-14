import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationProp} from '@react-navigation/native';
import {Home, Radio, User, Ticket} from "lucide-react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";

import {HomeTab} from "@/src/screens/employee/HomeTab";
import {ProfileTab} from "@/src/screens/employee/ProfileTab";
import {AccessTab} from "@/src/screens/employee/AccessTab";
import {PassesTab} from "@/src/screens/employee/PassesTab";

import {QRScannerScreen} from "@/src/screens/employee/QRScannerScreen";
import {DataScreen} from '@/src/screens/employee/DataScreen';
import {NotificationsScreen} from "@/src/screens/employee/NotificationsScreen";


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

type QuickAction = 'scan' | 'data';


function EmployeeTabs({navigation}: { navigation: NavigationProp<any> }) {

    const insets = useSafeAreaInsets();

    const handleQuickAction = (action: QuickAction) => {
        if (action === 'data') {
            navigation.navigate('MyData');
        } else if (action === 'scan') {
            navigation.navigate('ScanQr');
        }
    };

    return (
        <Tab.Navigator
            screenOptions={({route}) => ({
                headerShown: false,
                tabBarActiveTintColor: '#E31B23',
                tabBarInactiveTintColor: '#475569',
                tabBarStyle: {
                    backgroundColor: '#ffffff',
                    borderTopWidth: 1,
                    borderTopColor: '#e2e8f0',
                    paddingTop: 8,
                    paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
                    height: 56 + (insets.bottom > 0 ? insets.bottom : 8),
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '500',
                },
                tabBarIcon: ({color, size}) => {
                    const iconProps = {size: 24, color};

                    switch (route.name) {
                        case 'Home':
                            return <Home {...iconProps} />;
                        case 'Passes':
                            return <Ticket {...iconProps} />;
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
            {/*TODO remove the home place holder*/}
            <Tab.Screen name="Home">
                {(props) => <HomeTab {...props} onQuickAction={handleQuickAction}/>}
            </Tab.Screen>
            <Tab.Screen name="Passes" component={PassesTab}/>
            <Tab.Screen name="Access" component={AccessTab}/>
            <Tab.Screen name="Profile" component={ProfileTab}/>
        </Tab.Navigator>
    );
}


export default function EmployeeNavigator() {
    return (
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name="TabsBase" component={EmployeeTabs}/>

            <Stack.Screen name="MyData">
                {({navigation}: { navigation: NavigationProp<any> }) => (
                    <DataScreen onBack={() => navigation.goBack()}/>
                )}
            </Stack.Screen>

            <Stack.Screen name="ScanQr">
                {({navigation}: { navigation: NavigationProp<any> }) => (
                    <QRScannerScreen onBack={() => navigation.goBack()}/>
                )}
            </Stack.Screen>

            <Stack.Screen name="NotificationsScreen">
                {({navigation}: { navigation: NavigationProp<any> }) => (
                    <NotificationsScreen onBack={() => navigation.goBack()}/>
                )}
            </Stack.Screen>

        </Stack.Navigator>
    );
}