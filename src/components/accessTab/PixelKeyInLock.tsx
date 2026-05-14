import React from 'react';
import Svg, { Rect } from 'react-native-svg';

export function PixelKeyInLock() {
    return (
        <Svg width="100" height="100" viewBox="0 0 20 20" fill="none">
            <Rect x="6" y="10" width="8" height="6" fill="white" />
            <Rect x="7" y="11" width="6" height="4" fill="#10B981" />
            <Rect x="8" y="6" width="4" height="1" fill="white" />
            <Rect x="7" y="7" width="1" height="3" fill="white" />
            <Rect x="12" y="7" width="1" height="3" fill="white" />
            <Rect x="9" y="12" width="2" height="2" fill="white" />
            <Rect x="9" y="14" width="1" height="1" fill="white" />
        </Svg>
    );
}