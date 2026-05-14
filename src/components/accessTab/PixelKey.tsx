import React  from 'react';
import Svg, { Rect } from 'react-native-svg';

export function PixelKey() {
    return (
        <Svg width="80" height="80" viewBox="0 0 16 16" fill="none">
            <Rect x="2" y="7" width="10" height="2" fill="white" />
            <Rect x="11" y="5" width="2" height="2" fill="white" />
            <Rect x="10" y="6" width="1" height="1" fill="white" />
            <Rect x="13" y="6" width="1" height="1" fill="white" />
            <Rect x="10" y="9" width="1" height="1" fill="white" />
            <Rect x="13" y="9" width="1" height="1" fill="white" />
            <Rect x="11" y="9" width="2" height="2" fill="white" />
            <Rect x="3" y="5" width="1" height="2" fill="white" />
            <Rect x="5" y="9" width="1" height="2" fill="white" />
            <Rect x="7" y="5" width="1" height="2" fill="white" />
        </Svg>
    );
}