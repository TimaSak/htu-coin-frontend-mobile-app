import {View, Text} from "react-native";
import {VoteData, Poll} from "@/src/services/student/VoteTabService";

export function ActivePolls(props: {
    voteData: VoteData,
    predicate: (p: Poll) => boolean,
    callbackfn: (poll: Poll) => React.JSX.Element
}) {
    return (
        <View className="mb-8">
            <Text className="text-lg font-bold text-gray-900 mb-4">Active Polls</Text>
            <View className="gap-3">
                {props.voteData.polls
                    .filter(props.predicate)
                    .map(props.callbackfn)}
            </View>
        </View>
    );
}