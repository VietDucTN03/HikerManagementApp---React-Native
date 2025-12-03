import React, { useCallback, useState, useEffect } from 'react';
import { SafeAreaView, View, Text, FlatList, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import HikeCard from '../components/HikeCard';
import Menu from '../components/Menu';
import { initDatabase, getHikesFiltered } from '../database/HikeDatabase';

export default function HomeScreen({ navigation }) {
    const [hikes, setHikes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [sortOption, setSortOption] = useState('newest');
    const [difficultyFilter, setDifficultyFilter] = useState('All');

    const loadData = async (s = search, sort = sortOption, diff = difficultyFilter) => {
        try {
            setLoading(true);
            await initDatabase();
            const data = await getHikesFiltered(s, sort, diff);
            setHikes(data);
        } catch (error) {
            console.error('⚠️ Load Hikes Error:', error);
            setHikes([]);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    // Reload data mỗi khi search, sort hoặc difficulty thay đổi
    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            loadData();
        }, 300); // debounce 300ms (lấy dữ liệu sau 300ms (delay), không phải thay đổi dữ liệu rồi 300ms mới load.)

        return () => clearTimeout(delayDebounce);
    }, [search, sortOption, difficultyFilter]);

    const renderItem = ({ item }) => (
        <HikeCard item={item} onPress={() => navigation.navigate('HikeDetail', { hike: item })} />
    );

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-row items-center px-4 py-3 border-b border-gray-200 bg-[#0f766e]">
                <MaterialCommunityIcons name="hiking" size={24} color="white" />
                <Text className="text-white text-lg font-bold ml-2">Hike Management</Text>
            </View>

            <View className="p-4 bg-gray-50 border-b border-gray-200">
                <View className="relative mb-5">
                    <Ionicons
                        name="search-outline"
                        size={24}
                        color="gray"
                        style={{ position: 'absolute', left: 12, top: 14, zIndex: 1 }}
                    />
                    <TextInput
                        placeholder="Search by name or location..."
                        value={search}
                        onChangeText={setSearch}
                        className="bg-white rounded-xl p-4 pl-12 border border-gray-300 text-gray-700"
                    />
                </View>

                <View className="flex-row justify-between">
                    <View className="flex-1 mr-2">
                        <View className="flex-row items-center mb-1">
                            <MaterialIcons name="sort" size={20} color="#0f766e" />
                            <Text className="font-semibold ml-1 text-gray-600">Sort by</Text>
                        </View>
                        <View className="bg-white border border-gray-300 rounded-xl overflow-hidden">
                            <Picker
                                selectedValue={sortOption}
                                onValueChange={(value) => setSortOption(value)}
                                dropdownIconColor="#0f766e"
                            >
                                <Picker.Item label="Newest" value="newest" />
                                <Picker.Item label="Oldest" value="oldest" />
                            </Picker>
                        </View>
                    </View>

                    <View className="flex-1 ml-2">
                        <View className="flex-row items-center mb-1">
                            <FontAwesome5 name="mountain" size={14} color="#0f766e" />
                            <Text className="font-semibold ml-1 text-gray-600">Difficulty</Text>
                        </View>
                        <View className="bg-white border border-gray-300 rounded-xl overflow-hidden">
                            <Picker
                                selectedValue={difficultyFilter}
                                onValueChange={(value) => setDifficultyFilter(value)}
                                dropdownIconColor="#0f766e"
                            >
                                <Picker.Item label="All" value="All" />
                                <Picker.Item label="Easy 🟢" value="Easy" />
                                <Picker.Item label="Medium 🟡" value="Medium" />
                                <Picker.Item label="Hard 🔴" value="Hard" />
                            </Picker>
                        </View>
                    </View>
                </View>
            </View>

            {loading ? (
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="#0f766e" />
                    <Text className="mt-2 text-gray-500">Loading data...</Text>
                </View>
            ) : hikes.length === 0 ? (
                <View className="flex-1 justify-center items-center">
                    <MaterialCommunityIcons name="map-search-outline" size={50} color="gray" />
                    <Text className="text-gray-500 mt-2">No hikes found.</Text>
                    <TouchableOpacity
                        className="mt-4 bg-[#0f766e] px-4 py-2 rounded-xl flex-row items-center"
                        onPress={() => navigation.navigate('AddHike')}
                    >
                        <Ionicons name="add-circle-outline" size={20} color="white" />
                        <Text className="text-white font-semibold ml-2">Add Hike</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={hikes}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={{ padding: 16 }}
                />
            )}

            <Menu navigation={navigation} />
        </SafeAreaView>
    );
}