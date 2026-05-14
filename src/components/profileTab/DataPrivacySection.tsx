import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Download, Trash2, ChevronRight} from 'lucide-react-native';

export function DataPrivacySection() {
    return (
        <View className="mb-8">
            <Text className="text-lg font-bold text-gray-900 mb-4">Data Privacy</Text>

            <View className="gap-3">
                <TouchableOpacity
                    activeOpacity={0.7}
                    className="flex-row items-center justify-between p-4 bg-white border border-gray-200 rounded-lg active:border-[#E31B23]"
                >
                    <View className="flex-row items-center gap-3">
                        <Download size={20} color="#475569"/>
                        <View>
                            <Text className="font-bold text-gray-900">Export My Data</Text>
                            <Text className="text-sm text-slate-600">Download as JSON</Text>
                        </View>
                    </View>
                    <ChevronRight size={20} color="#94A3B8"/>
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.7}
                    className="flex-row items-center justify-between p-4 bg-white border-2 border-red-200 rounded-lg active:border-red-400"
                >
                    <View className="flex-row items-center gap-3">
                        <Trash2 size={20} color="#DC2626"/>
                        <View>
                            <Text className="font-bold text-red-600">Right to Erasure</Text>
                            <Text className="text-sm text-red-500">Delete my keys and burn my Soul</Text>
                        </View>
                    </View>
                    <ChevronRight size={20} color="#F87171"/>
                </TouchableOpacity>
            </View>
        </View>
    );
}