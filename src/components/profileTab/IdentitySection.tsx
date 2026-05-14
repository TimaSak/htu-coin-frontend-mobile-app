import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Copy, Check } from 'lucide-react-native';

export function IdentitySection({ onPress, copied, did }: { onPress: () => void; copied: boolean; did: string }) {
    return (
        <View className="mb-8">
            <Text className="text-lg font-bold text-gray-900 mb-4">Identity</Text>

            {/* Clean, flat layout container with zero unescaped whitespace */}
            <View className="w-full flex-row items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
                <View className="flex-1 pr-3">
                    <Text className="text-sm font-bold text-gray-900 mb-1">My DID</Text>
                    <Text className="text-xs font-mono text-slate-600 leading-4">{did}</Text>
                </View>
                <TouchableOpacity
                    onPress={onPress}
                    activeOpacity={0.7}
                    className="p-2 bg-gray-50 rounded-lg active:bg-gray-100 flex-shrink-0"
                >
                    {copied ? <Check size={20} color="#16A34A"/> : <Copy size={20} color="#475569"/>}
                </TouchableOpacity>
            </View>
        </View>
    );
}

// import React from 'react';
// import {View, Text, TouchableOpacity} from 'react-native';
// import {Copy, Check} from 'lucide-react-native';
//
// export function IdentitySection({onPress, copied, did}: { onPress: () => void, copied: boolean, did: string }) {
//     return (
//         <View className="mb-8">
//             <Text className="text-lg font-bold text-gray-900 mb-4">Identity</Text>
//
//             <View className="w-full flex-row items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
//                 <View className="flex-row items-start justify-between mb-2">
//                     <View className="flex-1 pr-3">
//                         <Text className="text-sm font-bold text-gray-900 mb-2">My DID</Text>
//                         <Text className="text-xs font-mono text-slate-600 leading-4">
//                             {did}
//                         </Text>
//                     </View>
//                     <TouchableOpacity onPress={onPress} className="p-2 bg-gray-50 rounded-lg active:bg-gray-100">
//                         {copied ? <Check size={20} color="#16A34A"/> : <Copy size={20} color="#475569"/>}
//                     </TouchableOpacity>
//                 </View>
//             </View>
//         </View>
//     );
// }