import {VoteData, Poll} from "@/src/services/student/VoteTabService";
import React from "react";
import {Text, View} from "react-native";

export function PastResult(props: {
    voteData: VoteData,
    predicate: (p: Poll) => boolean,
    callbackfn: (poll: Poll) => React.JSX.Element
}) {
    return (
        <View className="mb-12">
            <Text className="text-lg font-bold text-gray-900 mb-4">Past Results</Text>
            <View className="gap-3">
                {props.voteData.polls
                    .filter(props.predicate)
                    .map(props.callbackfn)}
            </View>
        </View>
    );
}