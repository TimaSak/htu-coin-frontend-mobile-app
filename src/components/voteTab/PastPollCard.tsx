import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Check, Trophy, ChevronRight } from 'lucide-react-native';

interface Poll {
    id: string;
    title: string;
    description: string;
    context?: string;
    options: { id: string; name: string; description?: string }[];
    endsIn: string;
    status: 'active' | 'ended';
    hasVoted: boolean;
    results?: { optionId: string; votes: number; percentage: number }[];
    userVote?: string;
    blockNumber?: string;
}

export function PastPollCard({ poll, onViewResults }: { poll: Poll; onViewResults: (poll: Poll) => void }) {
    const winner = poll.results?.reduce((max, r) => (r.percentage > max.percentage ? r : max));
    const winnerOption = poll.options.find((o) => o.id === winner?.optionId);

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => onViewResults(poll)}
            className=" p-5 bg-white border border-gray-200 rounded-lg active:border-gray-300"
        >
            <View className="flex-row items-start justify-between mb-3">
                <Text className="font-bold text-gray-900 flex-1 pr-3 text-base">{poll.title}</Text>
                <View className="bg-gray-200 px-3 py-1 rounded-full">
                    <Text className="text-gray-700 text-xs font-bold uppercase">Ended</Text>
                </View>
            </View>

            {winner && winnerOption && (
                <View className="mb-4">
                    <View className="flex-row items-center gap-2 mb-2">
                        <Trophy size={16} color="#CA8A04" />
                        <Text className="text-sm font-bold text-gray-900">Winner: {winnerOption.name}</Text>
                    </View>
                    <View className="h-2 bg-gray-200 rounded-full overflow-hidden mb-1">
                        <View
                            className="h-full bg-[#E31B23] rounded-full"
                            style={{ width: `${winner.percentage}%` }}
                        />
                    </View>
                    <Text className="text-xs text-slate-500 mt-1">{winner.percentage}% ({winner.votes.toLocaleString()} weighted votes)</Text>
                </View>
            )}

            <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                    {poll.hasVoted && <Check size={14} color="#16A34A" style={{ marginRight: 4 }} />}
                    <Text className="text-xs text-slate-500">
                        {poll.hasVoted ? 'You voted' : 'View results'}
                    </Text>
                </View>
                <View className="flex-row items-center gap-1">
                    <Text className="text-sm font-medium text-slate-600">Details</Text>
                    <ChevronRight size={16} color="#475569" />
                </View>
            </View>
        </TouchableOpacity>
    );
}