import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Info } from 'lucide-react-native';
import { PixelMegaphone } from './PixelMegaphone';
import { VoteData } from '@/src/services/student/VoteTabService';

export function VoteWeightCard(props: {
    voteData: VoteData;
    onPress: () => void;
    showTooltip: boolean;
    callbackfn: (item: any, idx: number) => React.JSX.Element;
}) {

    const boosts = props.voteData.weightBreakdown.filter(item => item.value < 1.0);

    return (
        <View className="bg-red-50 rounded-lg p-6 mb-6 border-2 border-[#E31B23]">
            <View className="flex-row items-start justify-between mb-4">
                <View className="flex-row items-center gap-3">
                    <PixelMegaphone />
                    <View>
                        <Text className="text-sm text-slate-600 mb-1">My Vote Weight</Text>
                        <Text className="text-4xl font-bold text-[#E31B23] font-mono">
                            {props.voteData.voteWeight.toFixed(1)}×
                        </Text>
                    </View>
                </View>
                <TouchableOpacity
                    onPress={props.onPress}
                    className="p-2 bg-white rounded-lg active:bg-gray-100"
                >
                    <Info size={20} color="#475569" />
                </TouchableOpacity>
            </View>

            {props.showTooltip ? (
                <View className="bg-white border border-red-100 rounded-lg p-4 space-y-2">
                    <Text className="text-xs font-bold text-gray-900 mb-3">Weight Breakdown:</Text>
                    {props.voteData.weightBreakdown.map(props.callbackfn)}
                </View>
            ) : (
                <Text className="text-sm text-slate-600 leading-5">
                    Boosted by:{' '}
                    {boosts.map((boost, index) => (
                        <Text key={index}>
                            <Text className="font-bold text-gray-900">
                                {boost.source} (+{boost.value.toFixed(1)})
                            </Text>
                            {index < boosts.length - 1 ? ', ' : ''}
                        </Text>
                    ))}
                </Text>
            )}
        </View>
    );
}