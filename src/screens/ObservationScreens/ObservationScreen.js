import React, { useState, useEffect, useCallback } from 'react';
import { FlatList, SafeAreaView, TextInput, TouchableOpacity, View, Text, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { useFocusEffect } from '@react-navigation/native';
import ObservationCard from '../../components/ObservationCard';
import Menu from '../../components/Menu';
import { getObservationsFiltered } from '../../database/HikeDatabase';

export default function ObservationScreen({ route, navigation }) {
    const { hikeId } = route.params;

    const [search, setSearch] = useState('');
    const [sortOption, setSortOption] = useState('newest');
    const [observations, setObservations] = useState([]);
    const [loading, setLoading] = useState(false);

    // Load observations
    const loadObservations = async (s = search, sort = sortOption) => {
        try {
            setLoading(true);
            const obs = await getObservationsFiltered(hikeId, s, sort);
            setObservations(Array.isArray(obs) ? obs : []);
        } catch (error) {
            console.error('⚠️ Load Observations Error:', error);
            setObservations([]);
        } finally {
            setLoading(false);
        }
    };

    // Load data when focus screen (returns from Add/Edit)
    useFocusEffect(
        useCallback(() => {
            loadObservations();
        }, [hikeId])
    );

    // Debounce search & sortOption is similar to HomeScreen
    useEffect(() => {
        const timer = setTimeout(() => {
            loadObservations(search, sortOption);
        }, 300);

        return () => clearTimeout(timer);
    }, [search, sortOption, hikeId]);

    return (
        <SafeAreaView className="flex-1 bg-[#FAFAFA]">
            <View className="bg-white shadow">
                <View className="flex-row justify-between items-center px-4 h-14">
                    <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
                        <Ionicons name="arrow-back" size={24} color="gray" />
                    </TouchableOpacity>
                    <Text className="text-[#111827] text-xl font-bold">Observations</Text>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('AddObservation', { hikeId })}
                        className="p-2"
                    >
                        <Ionicons name="add-circle-outline" size={28} color="#0f766e" />
                    </TouchableOpacity>
                </View>
                <View className="h-[1px] bg-gray-200" />
            </View>

            <View className="flex-1 p-4">
                <View className="flex-row items-center bg-white rounded-lg px-3 py-2 shadow-sm border border-gray-200 mb-3">
                    <Ionicons name="search" size={20} color="gray" className="mr-2" />
                    <TextInput
                        value={search}
                        onChangeText={setSearch}
                        placeholder="Search observation..."
                        className="flex-1 text-base text-gray-800"
                    />
                </View>

                <View className="bg-white border border-gray-300 rounded-lg mb-4 overflow-hidden">
                    <Picker
                        selectedValue={sortOption}
                        onValueChange={(value) => setSortOption(value)}
                        dropdownIconColor="#0f766e"
                    >
                        <Picker.Item label="Newest" value="newest" />
                        <Picker.Item label="Oldest" value="oldest" />
                    </Picker>
                </View>

                {loading ? (
                    <View className="flex-1 items-center justify-center">
                        <ActivityIndicator size="large" color="#0f766e" />
                        <Text className="text-gray-500 mt-2">Loading...</Text>
                    </View>
                ) : observations.length > 0 ? (
                    <FlatList
                        data={observations}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                onPress={() =>
                                    navigation.navigate('EditObservation', { observationId: item.id })
                                }
                            >
                                <ObservationCard item={item} />
                            </TouchableOpacity>
                        )}
                        showsVerticalScrollIndicator={false}
                    />
                ) : (
                    <View className="flex-1 items-center justify-center">
                        <Text className="text-gray-400 text-lg">No observations found</Text>
                    </View>
                )}
            </View>

            <Menu navigation={navigation} />
        </SafeAreaView>
    );
}