// src/components/student/voteTab/ActivePollCard.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRight, Check } from 'lucide-react-native';
import { Poll } from "@/src/services/student/VoteTabService";

export function ActivePollCard({ poll, onVoteNow }: { poll: Poll; onVoteNow: (poll: Poll) => void }) {
    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => onVoteNow(poll)}
            className="p-5 bg-white border border-gray-200 rounded-lg active:border-[#E31B23]"
        >
            <View className="flex-row items-start justify-between mb-3">
                <Text className="font-bold text-gray-900 flex-1 pr-3 text-base">{poll.title}</Text>

                {/* Dynamically adjust the ends-in badge if voted */}
                <View className={`${poll.hasVoted ? 'bg-green-100' : 'bg-[#E31B23]'} px-3 py-1 rounded-full`}>
                    <Text className={`${poll.hasVoted ? 'text-green-700' : 'text-white'} text-xs font-bold uppercase`}>
                        {poll.hasVoted ? 'Voted' : `Ends in ${poll.endsIn}`}
                    </Text>
                </View>
            </View>

            <Text className="text-sm text-slate-600 mb-4">{poll.description}</Text>

            <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-500">{poll.options.length} options</Text>
                {poll.hasVoted ? (
                    <View className="flex-row items-center gap-1.5">
                        <Check size={14} color="#16A34A" />
                        <Text className="text-sm font-bold text-green-600">View Results</Text>
                        <ChevronRight size={16} color="#16A34A" />
                    </View>
                ) : (
                    <View className="flex-row items-center gap-1">
                        <Text className="text-sm font-bold text-[#E31B23]">Vote Now</Text>
                        <ChevronRight size={16} color="#E31B23" />
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
}