import React from 'react';
import Svg, { Rect } from 'react-native-svg';

export function PixelRadio({ checked }: { checked: boolean }) {
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Rect x="4" y="4" width="16" height="16" fill={checked ? '#E31B23' : '#D1D5DB'} />
            {checked && (
                <>
                    <Rect x="8" y="12" width="2" height="2" fill="white" />
                    <Rect x="10" y="14" width="2" height="2" fill="white" />
                    <Rect x="12" y="12" width="2" height="2" fill="white" />
                    <Rect x="14" y="10" width="2" height="2" fill="white" />
                    <Rect x="16" y="8" width="2" height="2" fill="white" />
                </>
            )}
        </Svg>
    );
}