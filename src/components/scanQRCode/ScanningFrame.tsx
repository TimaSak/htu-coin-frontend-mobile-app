import React from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

interface ScanningFrameProps {
    callbackfn: (_: unknown, i: number) => React.JSX.Element;
    top: Animated.AnimatedInterpolation<number | string>;
}

export function ScanningFrame(props: ScanningFrameProps) {
    return <View className="relative z-10 flex-1 items-center justify-center pb-24">
        <View className="relative w-72 h-72">

            {/* Corner Brackets */}
            <View className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-[#E31B23]"/>
            <View className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-[#E31B23]"/>
            <View className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-[#E31B23]"/>
            <View className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-[#E31B23]"/>

            {/* Grid overlay */}
            <View className="absolute inset-0 flex-row flex-wrap opacity-30">
                {[...Array(9)].map(props.callbackfn)}
            </View>

            {/* Scanning Laser Line */}
            <Animated.View
                style={[{top: props.top}, styles.laserGlow]}
                className="absolute left-0 right-0 h-0.5 bg-[#E31B23]"
            />
        </View>

        {/* Instruction Text */}
        <View className="absolute bottom-5 pb-20 mb-10 left-0 right-0 items-center">
            <Text className="text-white text-lg font-medium mb-2">Position QR code in frame</Text>
        </View>
    </View>;
}

const styles = StyleSheet.create({
    laserGlow: {
        shadowColor: '#E31B23',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 5, // Android fallback for drop shadow
    }
});