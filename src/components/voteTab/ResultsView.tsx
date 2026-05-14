// src/components/student/voteTab/ResultsView.tsx
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Linking } from 'react-native';
import {Check, ChevronLeft, ExternalLink} from 'lucide-react-native';
import { ResultRow } from "@/src/components/voteTab/ResultRow";
import { Poll } from "@/src/services/student/VoteTabService";
import { useRoute } from '@react-navigation/native'; //

interface ResultsViewProps {
    onBack: () => void;
}

export function ResultsView({ onBack }: ResultsViewProps) {
    const route = useRoute<any>();

    const { poll } = route.params;

    const totalVotes = poll.results?.reduce((sum: number, r: any) => sum + r.votes, 0) || 0;
    const winner = poll.results?.reduce((max: any, r: any) => (r.percentage > max.percentage ? r : max));

    return (
        <View className="flex-1 bg-white">
            {/* Header */}
            <View className="bg-white border-b border-gray-200 px-6 py-4 pt-12 flex-row items-center gap-3">
            <TouchableOpacity
                    onPress={onBack}
                    activeOpacity={0.7}
                    className="p-1 rounded-lg active:bg-gray-100"
                >
                    <ChevronLeft size={24} color="#E31B23" />
                </TouchableOpacity>
                <Text className="text-xl font-bold text-gray-900">Live Results</Text>
            </View>

            {/* Content */}
            <ScrollView className="flex-1 px-6 py-6" showsVerticalScrollIndicator={false}>
                {/* Poll Info */}
                <View className="mb-6">
                    <Text className="text-xl font-bold text-gray-900 mb-2">{poll.title}</Text>
                    <View className="flex-row items-center gap-2 text-sm text-slate-600">
                        <Text className="text-slate-600">{totalVotes.toLocaleString()} weighted votes</Text>
                        <Text className="text-slate-400">•</Text>
                        <View className="flex-row items-center gap-1">
                            {poll.hasVoted && <Check size={16} color="#16A34A"/>}
                            <Text className="text-slate-600">{poll.hasVoted ? 'You voted' : 'Not voted'}</Text>
                        </View>
                    </View>
                </View>

                {/* Results Chart */}
                <View className="w-full items-center mb-2">
                    {poll.options.map((option: any) => {
                        const result = poll.results?.find((r: any) => r.optionId === option.id);
                        const isWinner = winner?.optionId === option.id;
                        const isUserVote = poll.userVote === option.id;

                        return (
                            <View key={option.id} className="w-full mb-4">
                                <ResultRow
                                    option={option}
                                    result={result}
                                    isWinner={isWinner}
                                    isUserVote={isUserVote}
                                />
                            </View>
                        );
                    })}
                </View>

                {/* Blockchain Proof */}
                {poll.blockNumber && poll.explorerUrl && (
                    <View className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-12">
                        <View className="mb-3">
                            <Text className="text-sm font-bold text-gray-900 mb-1">Blockchain Verification</Text>
                            <Text className="text-xs text-slate-600">
                                This poll is cryptographically secured on Polygon
                            </Text>
                        </View>
                        <View className="flex-row items-center justify-between">
                            <View>
                                <Text className="text-xs text-slate-500 mb-1">Block Number</Text>
                                <Text className="text-sm font-mono font-bold text-gray-900">#{poll.blockNumber}</Text>
                            </View>

                            <TouchableOpacity
                                onPress={() => Linking.openURL(poll.explorerUrl!)}
                                className="flex-row items-center gap-1"
                            >
                                <ExternalLink size={16} color="#E31B23"/>
                                <Text className="text-sm font-bold text-[#E31B23]">Verify on Polygon Scan</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}