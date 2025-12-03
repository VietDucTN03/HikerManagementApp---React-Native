import React, { useState, useCallback } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { deleteHike, getHikeById } from '../../database/HikeDatabase';
import { useFocusEffect } from '@react-navigation/native';
import Menu from '../../components/Menu';

export default function HikeDetailScreen({ route, navigation }) {
    const { hike: initialHike } = route.params || {};
    const [hike, setHike] = useState(initialHike);

    // Reload data every time screen is focused
    useFocusEffect(
        useCallback(() => {
            const fetchHike = async () => {
                if (initialHike?.id) {
                    const updatedHike = await getHikeById(initialHike.id);
                    if (updatedHike) setHike(updatedHike);
                }
            };
            fetchHike();
        }, [initialHike?.id])
    );

    if (!hike) return <View className="flex-1 items-center justify-center"><Text>No data</Text></View>;

    const handleDelete = () => {
        Alert.alert(
            'Confirm Delete',
            'Are you sure you want to delete this hike?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteHike(hike.id);
                            navigation.goBack();
                        } catch (error) {
                            console.error('Delete Hike Error:', error);
                            Alert.alert('Error', 'Cannot delete hike. Please try again.');
                        }
                    }
                },
            ]
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="h-14 bg-[#0f766e] justify-center px-4 shadow">
                <View className="flex-row items-center">
                    <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                    <Text className="text-lg font-bold ml-2 text-white">Hike Detail</Text>
                </View>
            </View>

            <ScrollView className="p-4">
                <View className="bg-white rounded-lg p-5 shadow mb-4">
                    <Text className="text-3xl text-[#0f766e] font-bold mb-3">{hike.name}</Text>
                    <Text className="italic text-sm text-[#374151] mb-3">{hike.description}</Text>

                    <View className="flex-row items-center mb-3">
                        <Ionicons name="location-outline" size={18} color="#0f766e" />
                        <Text className="ml-2 text-gray-700 text-[16px]">{hike.location}</Text>
                    </View>

                    <View className="flex-row items-center mb-3">
                        <MaterialIcons name="date-range" size={18} color="#0f766e" />
                        <Text className="ml-2 text-gray-700 text-[16px]">{hike.date}</Text>
                    </View>

                    <View className="flex-row items-center mb-3">
                        <FontAwesome5 name="parking" size={18} color="#0f766e" />
                        <Text className="ml-2 text-gray-700 text-[16px]">{hike.parking}</Text>
                    </View>

                    <View className="flex-row items-center mb-3">
                        <MaterialIcons name="straighten" size={18} color="#0f766e" />
                        <Text className="ml-2 text-gray-700 text-[16px]">{hike.length} km</Text>
                    </View>

                    <View className="flex-row items-center">
                        <FontAwesome5 name="mountain" size={18} color="#0f766e" />
                        <Text className="ml-2 text-gray-700 text-[16px] font-semibold">{hike.difficulty}</Text>
                    </View>
                </View>

                <View className="flex-row justify-between mb-3">
                    <TouchableOpacity
                        onPress={() => navigation.navigate('EditHike', { hike })}
                        className="flex-1 bg-[#0288D1] rounded-lg p-3 items-center mr-2 flex-row justify-center"
                    >
                        <MaterialIcons name="edit" size={20} color="white" />
                        <Text className="text-white font-bold ml-2">Edit Hike</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleDelete}
                        className="flex-1 bg-[#D32F2F] rounded-lg p-3 items-center ml-2 flex-row justify-center"
                    >
                        <MaterialIcons name="delete" size={20} color="white" />
                        <Text className="text-white font-bold ml-2">Delete Hike</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    onPress={() => navigation.navigate('Observation', { hikeId: hike.id })}
                    className="bg-[#0f766e] rounded-lg p-3 items-center flex-row justify-center"
                >
                    <MaterialIcons name="visibility" size={20} color="white" />
                    <Text className="text-white font-bold ml-2">View Observations</Text>
                </TouchableOpacity>
            </ScrollView>

            <Menu navigation={navigation} />
        </SafeAreaView>
    );
}