// src/screens/student/VoteTab.tsx
import React, {useState, useEffect} from 'react';
import {View, Text, ScrollView, ActivityIndicator} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NavigationProp} from "@react-navigation/native";

import {VoteWeightCard} from "@/src/components/voteTab/VoteWeightCard";
import {ActivePolls} from "@/src/components/voteTab/ActivePolls";
import {PastResult} from "@/src/components/voteTab/PastResult";
import {ActivePollCard} from "@/src/components/voteTab/ActivePollCard";
import {PastPollCard} from "@/src/components/voteTab/PastPollCard";
import {VoteTabService, VoteData, Poll} from "@/src/services/student/VoteTabService";

interface StudentVoteTabProps {
    navigation: NavigationProp<any>;
}

export function VoteTab({navigation}: StudentVoteTabProps) {
    const [voteData, setVoteData] = useState<VoteData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [showTooltip, setShowTooltip] = useState(false);

    // Fetch fresh data from our service on mount
    const loadData = async () => {
        setIsLoading(true);
        const data = await VoteTabService.getStudentVoteData();
        setVoteData(data);
        setIsLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleVoteNow = (poll: Poll) => {
        if (poll.hasVoted) {
            navigation.navigate('ResultsView', {poll});
            return;
        }

        // We only pass pure serializable data (no functions!) to the route
        navigation.navigate('BallotView', {
            pollId: poll.id,
            voteWeight: voteData?.voteWeight || 1.0,
        });
    };

    // When user clicks "Details" on a past ended poll
    const handleViewResults = (poll: Poll) => {
        navigation.navigate('ResultsView', {poll});
    };

    if (isLoading || !voteData) {
        return (
            <View className="flex-1 bg-white items-center justify-center">
                <ActivityIndicator size="large" color="#E31B23"/>
            </View>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-white" edges={['top']}>
            <ScrollView
                className="flex-1"
                contentContainerStyle={{
                    paddingLeft: 24,   // px-6
                    paddingRight: 24,  // px-6
                    paddingTop: 24,    // pt-6
                    paddingBottom: 40, // pb-10
                    flexGrow: 1,
                }}
                showsVerticalScrollIndicator={false}
            >

                <Text className="text-3xl font-bold text-gray-900 mb-6">Governance</Text>

                {/* Vote Weight Card */}
                <VoteWeightCard
                    voteData={voteData}
                    onPress={() => setShowTooltip(!showTooltip)}
                    showTooltip={showTooltip}
                    callbackfn={(item, idx) => (
                        <View key={idx} className="flex-row items-center justify-between mb-2">
                            <Text className="text-sm text-slate-600">{item.source}</Text>
                            <Text className="text-sm font-mono font-bold text-[#E31B23]">
                                {item.value > 1 ? item.value.toFixed(1) : `+${item.value.toFixed(1)}`}
                            </Text>
                        </View>
                    )}
                />

                {/* Active Polls */}
                <ActivePolls
                    voteData={voteData}
                    predicate={(p) => p.status === 'active'}
                    callbackfn={(poll) => (
                        <View key={poll.id} className="mb-2">
                            <ActivePollCard poll={poll} onVoteNow={handleVoteNow}/>
                        </View>
                    )}
                />

                {/* Past Results */}
                <PastResult
                    voteData={voteData}
                    predicate={(p) => p.status === 'ended'}
                    callbackfn={(poll) => (
                        <View key={poll.id} className="mb-2">
                            <PastPollCard poll={poll} onViewResults={handleViewResults}/>
                        </View>
                    )}
                />
            </ScrollView>
        </SafeAreaView>
    );
}