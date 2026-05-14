import React from 'react';
import { View, StyleSheet } from 'react-native';

interface HTUCoinLogoProps {
    size?: number;
    color?: string;
    className?: string; // Kept for NativeWind/Tailwind integration compatibility
}

export function HTUCoinLogo({ size = 40, color = '#E31B23', className = '' }: HTUCoinLogoProps) {
    // Calculate scaling factor based on the original 40x40 viewport grid layout
    const scale = size / 40;

    // Helper function to scale absolute coordinates dynamically
    const p = (val: number) => val * scale;

    return (
        <View
            className={className}
            style={{ width: size, height: size, position: 'relative' }}
        >
            {/* Outer Frame Borders */}
            <View style={[styles.pixel, { left: p(8), top: p(4), width: p(24), height: p(4), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(4), top: p(8), width: p(4), height: p(24), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(32), top: p(8), width: p(4), height: p(24), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(8), top: p(32), width: p(24), height: p(4), backgroundColor: color }]} />

            {/* Core H-Glyph Matrix */}
            <View style={[styles.pixel, { left: p(12), top: p(12), width: p(4), height: p(16), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(24), top: p(12), width: p(4), height: p(16), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(16), top: p(18), width: p(8), height: p(4), backgroundColor: color }]} />

            {/* Outer Frame Corner Connecting Brackets */}
            <View style={[styles.pixel, { left: p(8), top: p(8), width: p(4), height: p(4), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(28), top: p(8), width: p(4), height: p(4), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(8), top: p(28), width: p(4), height: p(4), backgroundColor: color }]} />
            <View style={[styles.pixel, { left: p(28), top: p(28), width: p(4), height: p(4), backgroundColor: color }]} />
        </View>
    );
}

const styles = StyleSheet.create({
    pixel: {
        position: 'absolute',
    },
});