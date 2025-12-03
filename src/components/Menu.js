import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function Menu({ navigation }) {
    return (
        <View className="flex-row justify-around bg-[#0f766e] p-3 rounded-t-sm shadow-md">
            <TouchableOpacity
                onPress={() => navigation.navigate('Home')}
                className="items-center"
                activeOpacity={0.7}
            >
                <Ionicons name="home-outline" size={24} color="white" />
                <Text className="text-white text-xs mt-1">Home</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => navigation.navigate('AddHike')}
                className="items-center"
                activeOpacity={0.7}
            >
                <Ionicons name="add-circle-outline" size={24} color="white" />
                <Text className="text-white text-xs mt-1">Add</Text>
            </TouchableOpacity>
        </View>
    );
}