// src/navigation/AuthNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Onboarding } from '@/src/screens/auth/Onboarding';

const Stack = createNativeStackNavigator();

interface AuthNavigatorProps {
    onLoginComplete: (mode: 'student' | 'employee') => void;
}

export default function AuthNavigator({ onLoginComplete }: AuthNavigatorProps) {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login1">
                {() => <Onboarding onComplete={onLoginComplete} />}
            </Stack.Screen>
        </Stack.Navigator>
    );
}