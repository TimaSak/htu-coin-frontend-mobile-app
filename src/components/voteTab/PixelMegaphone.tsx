import React from 'react';
import Svg, { Rect } from 'react-native-svg';

export function PixelMegaphone() {
    return (
        <Svg width="48" height="48" viewBox="0 0 16 16" fill="none">
            <Rect x="8" y="6" width="2" height="4" fill="#E31B23" />
            <Rect x="6" y="5" width="2" height="6" fill="#E31B23" />
            <Rect x="4" y="4" width="2" height="8" fill="#E31B23" />
            <Rect x="2" y="6" width="2" height="4" fill="#E31B23" />
            <Rect x="10" y="8" width="2" height="2" fill="#E31B23" />
            <Rect x="10" y="10" width="2" height="3" fill="#E31B23" />
            <Rect x="9" y="13" width="2" height="1" fill="#E31B23" />
            <Rect x="11" y="5" width="1" height="1" fill="#E31B23" opacity="0.5" />
            <Rect x="13" y="4" width="1" height="1" fill="#E31B23" opacity="0.3" />
            <Rect x="11" y="10" width="1" height="1" fill="#E31B23" opacity="0.5" />
            <Rect x="13" y="11" width="1" height="1" fill="#E31B23" opacity="0.3" />
        </Svg>
    );
}