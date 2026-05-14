import {TouchableOpacity, View, Text} from "react-native";

export function WalletSwitchToggle(props: {
    onPress: () => void,
    activeView: "credentials" | "access",
    onPress1: () => void
}) {
    return (
        <View className="flex-row bg-gray-100 rounded-lg p-1 mb-6">
            <TouchableOpacity
                onPress={props.onPress}
                className={`flex-1 py-3 px-4 rounded-md transition-colors ${
                    props.activeView === "credentials" ? "bg-[#E31B23]" : "bg-transparent"
                }`}
            >
                <Text
                    className={`text-center font-bold ${
                        props.activeView === "credentials" ? "text-white" : "text-slate-600"
                    }`}
                >
                    Credentials
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={props.onPress1}
                className={`flex-1 py-3 px-4 rounded-md transition-colors ${
                    props.activeView === "access" ? "bg-[#E31B23]" : "bg-transparent"
                }`}
            >
                <Text
                    className={`text-center font-bold ${
                        props.activeView === "access" ? "text-white" : "text-slate-600"
                    }`}
                >
                    Access Passes
                </Text>
            </TouchableOpacity>
        </View>
    );
}