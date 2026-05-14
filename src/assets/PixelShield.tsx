import React from 'react';
import { View, StyleSheet } from 'react-native';

interface PixelShieldProps {
    size?: number;
    color?: string;
    className?: string; // Optional for Tailwind support
}

export function PixelShield({ size = 120, color = '#E31B23', className = '' }: PixelShieldProps) {
    // Calculate scaling factor based on the original 120x120 viewBox
    const scale = size / 120;

    // Helper function to dynamically scale absolute coordinates
    const p = (val: number) => val * scale;

    return (
        <View
            className={className}
            style={{ width: size, height: size, position: 'relative' }}
        >
            {/* Pixelated shield shape */}
            <View style={[styles.pixel, { left: p(30), top: p(20), width: p(60), height: p(10), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(20), top: p(30), width: p(80), height: p(10), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(20), top: p(40), width: p(80), height: p(10), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(20), top: p(50), width: p(80), height: p(10), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(20), top: p(60), width: p(80), height: p(10), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(30), top: p(70), width: p(60), height: p(10), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(40), top: p(80), width: p(40), height: p(10), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(50), top: p(90), width: p(20), height: p(10), backgroundColor: color }]} />

            {/* White lock symbol */}
            <View style={[styles.pixel, { left: p(50), top: p(45), width: p(20), height: p(25), backgroundColor: 'white' }]} />
            <View style={[styles.pixel, { left: p(55), top: p(40), width: p(10), height: p(10), backgroundColor: 'white' }]} />
            <View style={[styles.pixel, { left: p(50), top: p(35), width: p(5), height: p(5), backgroundColor: 'white' }]} />
            <View style={[styles.pixel, { left: p(65), top: p(35), width: p(5), height: p(5), backgroundColor: 'white' }]} />
        </View>
    );
}

const styles = StyleSheet.create({
    pixel: {
        position: 'absolute',
    },
});