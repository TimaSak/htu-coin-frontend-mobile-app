import React from 'react';
import Svg, { Rect } from 'react-native-svg';

export function PixelX() {
    return (
        <Svg width="80" height="80" viewBox="0 0 16 16" fill="none">
            <Rect x="3" y="3" width="2" height="2" fill="white" />
            <Rect x="5" y="5" width="2" height="2" fill="white" />
            <Rect x="7" y="7" width="2" height="2" fill="white" />
            <Rect x="9" y="5" width="2" height="2" fill="white" />
            <Rect x="11" y="3" width="2" height="2" fill="white" />
            <Rect x="5" y="9" width="2" height="2" fill="white" />
            <Rect x="3" y="11" width="2" height="2" fill="white" />
            <Rect x="9" y="9" width="2" height="2" fill="white" />
            <Rect x="11" y="11" width="2" height="2" fill="white" />
        </Svg>
    );
}