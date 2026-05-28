// htucoin_mobile/App.tsx
import React, { useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import api, { setupAxiosInterceptors } from '../shared/auth/api-client';
import { MobileSecureStorage } from './src/utils/secure-storage';

// Initialize API interceptors for the mobile app
setupAxiosInterceptors(api, MobileSecureStorage);

// Navigators
import AuthNavigator from './src/navigation/AuthNavigator';
import StudentNavigator from './src/navigation/StudentNavigator';
import EmployeeNavigator from './src/navigation/EmployeeNavigator';

export default function App() {
    // null = not logged in, 'student' or 'employee' = logged in
    const [userRole, setUserRole] = useState<null | 'student' | 'employee'>(null);
    const [isAppLoading, setIsAppLoading] = useState(false);

    // The function the auth stack calls when finished (lowercase matching)
    const handleLogin = (role: 'student' | 'employee') => {
        setIsAppLoading(true);
        setUserRole(role);

        // Simulate token payload unpacking from backend
        setTimeout(() => {
            setIsAppLoading(false);
        }, 2500);
    };

    return (
        <SafeAreaProvider style={{ flex: 1 }}>
            <NavigationContainer>
                {isAppLoading ? (
                    // 👇 Fixed: Removed the 'justifyCentering' typo to satisfy the compiler
                    <View style={{ flex: 1, backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center' }}>
                        <ActivityIndicator size="large" color="#E31B23" />
                    </View>
                ) : (
                    <>
                        {userRole === null && (
                            <AuthNavigator onLoginComplete={handleLogin} />
                        )}
                        {userRole === 'student' && (
                            <StudentNavigator />
                        )}
                        {userRole === 'employee' && (
                            <EmployeeNavigator />
                        )}
                    </>
                )}
            </NavigationContainer>
        </SafeAreaProvider>
    );
}