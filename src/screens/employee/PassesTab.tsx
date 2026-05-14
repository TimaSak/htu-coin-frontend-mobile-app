import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useState, useEffect} from 'react';
import {View, Text, ScrollView, ActivityIndicator} from 'react-native';
import {AccessPassItem} from "@/src/components/walletTab/AccessPassItem";
import {PassesTabService, PassesDataResponse} from "@/src/services/employee/PassesTabService";

export function PassesTab() {
    const [passesData, setPassesData] = useState<PassesDataResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            const data = await PassesTabService.getPassesData();
            setPassesData(data);
            setIsLoading(false);
        };
        loadData();
    }, []);


    if (isLoading || !passesData) {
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
                <Text className="text-3xl font-bold text-gray-900 mb-6">Access Passes</Text>

                <View className="w-full">
                    {passesData.accessPasses.map((pass) => (
                        <View key={pass.id} className="w-full mb-3">
                            <AccessPassItem
                                title={pass.title}
                                status={pass.status}
                                lastUsed={pass.lastUsed}
                            />
                        </View>
                    ))}
                </View>

                <View className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                    <Text className="text-sm text-slate-600 leading-5">
                        <Text className="font-bold text-gray-900">Access Rights: </Text>
                        Your passes are managed by HR and Facilities. Contact your department head to request additional access.
                    </Text>
                </View>

            </ScrollView>

        </SafeAreaView>
    );
}


