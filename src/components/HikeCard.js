import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

export default function HikeCard({ item, onPress }) {

    const difficultyColor =
        item.difficulty === 'Easy'
            ? '#22c55e'
            : item.difficulty === 'Medium'
                ? '#facc15'
                : item.difficulty === 'Hard'
                    ? '#ef4444'
                    : '#6b7280';

    return (
        <TouchableOpacity
            onPress={() => onPress(item)}
            className="bg-[#F3FAF7] border border-[#B7E4C7] rounded-2xl p-4 mb-4 flex-row items-center shadow-sm"
            activeOpacity={0.8}
        >
            <View className="w-14 h-14 rounded-full items-center justify-center mr-4 bg-white border border-[#B7E4C7] shadow-sm">
                <MaterialCommunityIcons name="hiking" size={28} color="#0f766e" />
            </View>

            <View className="flex-1">
                <Text numberOfLines={1} className="text-[#0f766e] text-[22px] font-bold mb-1">
                    {item.name}
                </Text>

                <View className="flex-row items-center my-1">
                    <Text numberOfLines={2} className="text-[#374151] text-[16px] italic ml-1">
                        {item.description || 'Unknown'}
                    </Text>
                </View>

                <View className="flex-row items-center mt-2">
                    <Ionicons name="calendar-outline" size={16} color="#6B7280" />
                    <Text className="text-[#374151] text-[16px] ml-1">{item.date}</Text>
                </View>

                <View className="flex-row items-center mt-2">
                    <Ionicons name="location-outline" size={16} color="#6B7280" />
                    <Text numberOfLines={2} className="text-[#374151] text-[16px] ml-1">
                        {item.location || 'Unknown'}
                    </Text>
                </View>

                <View className="flex-row items-center mt-2">
                    <FontAwesome5 name="flag" size={14} color={difficultyColor} />
                    <Text className="font-semibold text-[16px] ml-2" style={{ color: difficultyColor }}>
                        {item.difficulty}
                    </Text>
                </View>
            </View>

            <Ionicons name="chevron-forward" size={24} color="#9E9E9E" />
        </TouchableOpacity>
    );
}