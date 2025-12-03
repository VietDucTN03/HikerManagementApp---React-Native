import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { addObservation } from '../../database/HikeDatabase';

export default function AddObservationScreen({ route, navigation }) {
    
    const { hikeId } = route.params;
    const [form, setForm] = useState({ observation: '', comment: '' });

    const handleSave = async () => {
        if (!form.observation.trim()) {
            Alert.alert('Validation', 'Observation is empty, please enter data.');
            return;
        }

        const time = new Date().toISOString(); // Lưu thời gian hiện tại
        try {
            await addObservation(hikeId, form.observation, time, form.comment);
            Alert.alert('Success', 'Observation added successfully!', [
                { text: 'OK', onPress: () => navigation.goBack() },
            ]);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to add observation.');
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="bg-white shadow">
                <View className="flex-row justify-between items-center px-4 h-14">
                    <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
                        <Ionicons name="arrow-back" size={24} color="gray" />
                    </TouchableOpacity>
                    <Text className="text-[#111827] text-xl font-bold">Add Observation</Text>
                    <View className="p-2">
                    </View>
                </View>
                <View className="h-[1px] bg-gray-200" />
            </View>

            <ScrollView className="p-5">
                <TextInput
                    placeholder="Observation (required)"
                    value={form.observation}
                    onChangeText={(t) => setForm({ ...form, observation: t })}
                    className="border-b border-[#0f766e] text-base mb-4"
                />
                <TextInput
                    placeholder="Additional comments"
                    value={form.comment}
                    onChangeText={(t) => setForm({ ...form, comment: t })}
                    className="border-b border-[#0f766e] text-base mb-4"
                />

                <TouchableOpacity
                    onPress={handleSave}
                    className="bg-[#0f766e] rounded-lg p-4 mt-3 items-center"
                >
                    <Text className="text-white font-bold">Save</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}