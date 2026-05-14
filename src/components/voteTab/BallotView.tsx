// src/components/student/voteTab/BallotView.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { ConfirmationModal } from "@/src/components/voteTab/ConfirmationModal";
import { PixelRadio } from "@/src/components/voteTab/PixelRadio";
import { useRoute, useNavigation } from '@react-navigation/native';
import { VoteTabService, Poll } from "@/src/services/student/VoteTabService";
import {ChevronLeft} from "lucide-react-native";

interface OptionType {
    id: string;
    name: string;
    description?: string;
}

function Header(props: { onPress: () => void }) {
    return (
    <View className="bg-white border-b border-gray-200 px-6 py-4 pt-12 flex-row items-center gap-3">
        <TouchableOpacity
            onPress={props.onPress}
            activeOpacity={0.7}
            className="p-1 rounded-lg active:bg-gray-100"
        >
            <ChevronLeft size={24} color="#E31B23" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-gray-900">Cast Your Vote</Text>
    </View>
    );
}

function Content(props: {
    title: string,
    context: string | undefined,
    options: OptionType[];
    callbackfn: (option: OptionType) => React.JSX.Element;
}) {
    return (
        <ScrollView className="flex-1 px-6 py-6" showsVerticalScrollIndicator={false}>
            <View className="mb-6">
                <Text className="text-xl font-bold text-gray-900 mb-2">{props.title}</Text>
                {props.context && (
                    <Text className="text-sm text-slate-600 leading-5">{props.context}</Text>
                )}
            </View>
            <View className="gap-3 mb-8">
                {props.options.map(props.callbackfn)}
            </View>
        </ScrollView>
    );
}

function StickyFooter(props: { voteWeight: number, onPress: () => void, selectedOption: string | null }) {
    return (
        <View className="bg-white border-t border-gray-200 px-6 py-4 pb-8">
            <View className="mb-3 items-center">
                <Text className="text-sm text-slate-600">
                    Casting vote with <Text className="font-mono font-bold text-[#E31B23]">{props.voteWeight}× weight</Text>
                </Text>
            </View>
            <TouchableOpacity
                onPress={props.onPress}
                disabled={!props.selectedOption}
                className={`w-full py-4 rounded-lg items-center ${
                    !props.selectedOption ? "bg-gray-300" : "bg-[#E31B23]"
                }`}
            >
                <Text className="text-white font-bold text-base">Submit Ballot</Text>
            </TouchableOpacity>
        </View>
    );
}

export function BallotView({ onBack }: { onBack: () => void }) {
    const route = useRoute<any>();
    const navigation = useNavigation<any>();

    // Extract parameters passed from the dashboard
    const { pollId, voteWeight } = route.params;

    const [poll, setPoll] = useState<Poll | null>(null);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fetch this specific poll directly from our service on mount
    useEffect(() => {
        const fetchPoll = async () => {
            const data = await VoteTabService.getStudentVoteData();
            const foundPoll = data.polls.find(p => p.id === pollId);
            if (foundPoll) {
                setPoll(foundPoll);
            }
        };
        fetchPoll();
    }, [pollId]);

    const handleConfirmVote = async () => {
        if (!poll || !selectedOption) return;

        setShowConfirmation(false);
        setIsSubmitting(true);

        // Submit the transaction to our backend mock service
        await VoteTabService.submitVote(poll.id, selectedOption);

        // Simulate local state mutations on the blockchain
        const updatedPoll: Poll = {
            ...poll,
            hasVoted: true,
            userVote: selectedOption,
            blockNumber: '992815',
            explorerUrl: 'https://polygonscan.com/block/992815',
            results: [
                { optionId: poll.options[0].id, votes: 651, percentage: 35 },
                { optionId: poll.options[1].id, votes: 850, percentage: 45 },
                { optionId: poll.options[2].id, votes: 380, percentage: 20 },
            ],
        };

        setIsSubmitting(false);

        // Push the user directly to the live ResultsView
        navigation.replace('ResultsView', { poll: updatedPoll });
    };

    if (!poll || isSubmitting) {
        return (
            <View className="flex-1 bg-white items-center justify-center">
                <ActivityIndicator size="large" color="#E31B23" />
                {isSubmitting && <Text className="mt-4 font-bold text-gray-900">Minting proof of vote...</Text>}
            </View>
        );
    }

    return (
        <View className="flex-1 bg-white">
            {/* Header */}
            <Header onPress={onBack}/>

            {/* Content */}
            <Content
                title={poll.title}
                context={poll.context}
                options={poll.options}
                callbackfn={(option) => (
                    <TouchableOpacity
                        key={option.id}
                        activeOpacity={0.8}
                        onPress={() => setSelectedOption(option.id)}
                        className={`rounded-lg p-4 border-2 ${
                            selectedOption === option.id
                                ? 'bg-red-50 border-[#E31B23]'
                                : 'bg-white border-gray-200'
                        }`}
                    >
                        <View className="flex-row items-start gap-3">
                            <View className="flex-shrink-0 mt-1">
                                <PixelRadio checked={selectedOption === option.id}/>
                            </View>
                            <View className="flex-1">
                                <Text className="font-bold text-gray-900 mb-1">{option.name}</Text>
                                {option.description && (
                                    <Text className="text-sm text-slate-600">{option.description}</Text>
                                )}
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />

            {/* Sticky Footer */}
            <StickyFooter voteWeight={voteWeight} onPress={() => setShowConfirmation(true)} selectedOption={selectedOption}/>

            {/* Confirmation Modal */}
            {showConfirmation && (
                <ConfirmationModal
                    voteWeight={voteWeight}
                    onConfirm={handleConfirmVote}
                    onCancel={() => setShowConfirmation(false)}
                />
            )}
        </View>
    );
}