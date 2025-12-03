import React from 'react';
import { View, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function ObservationCard({ item }) {
    return (
        <View className="bg-white rounded-lg p-3 mb-2 shadow">
            <View className="flex-row items-center mb-1">
                <MaterialIcons name="remove-red-eye" size={18} color="#0f766e" />
                <Text className="ml-2 font-semibold text-gray-700">{item.observation}</Text>
            </View>
            {item.comment ? <Text className="text-gray-500 text-sm mb-1">{item.comment}</Text> : null}
            <Text className="text-gray-400 text-xs">{item.time}</Text>
        </View>
    );
}