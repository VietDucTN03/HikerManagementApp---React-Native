import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Menu from '../../components/Menu';
import { updateObservation, deleteObservation, getObservationById } from '../../database/HikeDatabase';

export default function EditObservationScreen({ route, navigation }) {

    const { observationId } = route.params || {};
    const [form, setForm] = useState({ observation: '', comment: '' });
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);

    useEffect(() => {
        const loadObservation = async () => {
            setInitialLoading(true);
            try {
                const obs = await getObservationById(observationId);
                if (obs) setForm({ observation: obs.observation, comment: obs.comment });
            } catch (error) {
                console.error('Load Observation Error:', error);
                Alert.alert('Error', 'Failed to load observation');
            } finally {
                setInitialLoading(false);
            }
        };
        loadObservation();
    }, [observationId]);

    const handleSave = async () => {

        if (!form.observation.trim()) {
            Alert.alert('Validation', 'Observation is empty, please enter data.');
            return;
        }

        setLoading(true);
        try {
            await updateObservation(observationId, form.observation, form.comment);
            Alert.alert('Success', 'Observation updated successfully');
            navigation.goBack();
        } catch (error) {
            console.error('Update Error:', error);
            Alert.alert('Error', 'Failed to update observation');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = () => {
        Alert.alert(
            'Confirm Delete',
            'Are you sure you want to delete this observation?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        setLoading(true);
                        try {
                            await deleteObservation(observationId);
                            Alert.alert('Deleted', 'Observation deleted successfully');
                            navigation.goBack();
                        } catch (error) {
                            console.error('Delete Error:', error);
                            Alert.alert('Error', 'Failed to delete observation');
                        } finally {
                            setLoading(false);
                        }
                    },
                },
            ]
        );
    };

    if (initialLoading) {
        return (
            <SafeAreaView className="flex-1 justify-center items-center">
                <ActivityIndicator size="large" color="#0f766e" />
                <Text className="mt-2 text-gray-500">Loading observation...</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-[#FAFAFA]">
            <View className="bg-white shadow">
                <View className="flex-row justify-between items-center px-4 h-14">
                    <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
                        <Ionicons name="arrow-back" size={24} color="gray" />
                    </TouchableOpacity>
                    <Text className="text-[#111827] text-xl font-bold">Edit Observation</Text>
                    <View className="p-2" />
                </View>
                <View className="h-[1px] bg-gray-200" />
            </View>

            <ScrollView className="p-4">
                <TextInput
                    placeholder="Observation"
                    value={form.observation}
                    onChangeText={(t) => setForm({ ...form, observation: t })}
                    className="bg-white rounded-lg p-3 border border-gray-300 mb-4"
                />
                <TextInput
                    placeholder="Comment"
                    value={form.comment}
                    onChangeText={(t) => setForm({ ...form, comment: t })}
                    className="bg-white rounded-lg p-3 border border-gray-300 mb-4"
                />

                {loading ? (
                    <ActivityIndicator size="large" color="#0f766e" className="my-4" />
                ) : (
                    <View className="flex-row justify-between">
                        <TouchableOpacity
                            onPress={handleDelete}
                            className="flex-1 bg-[#D32F2F] rounded-lg p-4 items-center"
                        >
                            <Text className="text-white font-bold">Delete</Text>
                        </TouchableOpacity>
                        <View className="w-3" />
                        <TouchableOpacity
                            onPress={handleSave}
                            className="flex-1 bg-[#0f766e] rounded-lg p-4 items-center"
                        >
                            <Text className="text-white font-bold">Save</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>

            <Menu navigation={navigation} />
        </SafeAreaView>
    );
}