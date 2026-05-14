import React from 'react';
import {Text, TouchableOpacity} from 'react-native';
import {Copy, Check} from 'lucide-react-native';

export function ShareLink(props: { onPress: () => void, copied: boolean }) {
    return (
        <TouchableOpacity
            onPress={props.onPress}
            activeOpacity={0.7}
            className="bg-white border-2 border-[#E31B23] py-4 px-6 rounded-lg flex-row items-center justify-center "
        >
            {props.copied ? (
                <>
                    <Check className="mr-2" size={20} color="#E31B23"/>
                    <Text className="text-[#E31B23] font-bold text-base">Link Copied!</Text>
                </>
            ) : (
                <>
                    <Copy className="mr-2" size={20} color="#E31B23"/>
                    <Text className="text-[#E31B23] font-bold text-base">Copy Verification Link</Text>
                </>
            )}
        </TouchableOpacity>
    );
}
