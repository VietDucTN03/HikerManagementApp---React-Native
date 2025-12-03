import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { updateHike } from '../../database/HikeDatabase';
import Menu from '../../components/Menu';

export default function EditHikeScreen({ route, navigation }) {
    const { hike } = route.params || {};
    const [form, setForm] = useState({ ...hike });
    const [showDatePicker, setShowDatePicker] = useState(false);

    const handleDateChange = (event, selectedDate) => {
        setShowDatePicker(false);
        if (selectedDate) {
            const isoDate = selectedDate.toISOString().split('T')[0];
            setForm({ ...form, date: isoDate });
        }
    };

    const handleSave = async () => {
        if (!form.name.trim() || !form.location.trim() || !form.date.trim()) {
            Alert.alert('Error', 'Please enter full name, location and date.');
            return;
        }
        try {
            await updateHike(form);
            Alert.alert('Success', 'Hike updated!', [
                { text: 'OK', onPress: () => navigation.goBack() },
            ]);
        } catch (error) {
            console.error('Update Hike Error:', error);
            Alert.alert('Error', 'Failed to update hike.');
        }
    };

    const renderInputWithLabel = (label, icon, placeholder, value, onChange, keyboardType = 'default', multiline = false, height = 50) => (
        <View className="mb-4">
            <View className="flex-row items-center mb-1.5">
                {icon}
                <Text className="ml-2 font-semibold text-gray-700">{label}</Text>
            </View>
            <View className="flex-row items-center bg-white rounded-lg border border-gray-300 px-3">
                <TextInput
                    placeholder={placeholder}
                    value={value}
                    onChangeText={onChange}
                    keyboardType={keyboardType}
                    multiline={multiline}
                    className="flex-1 text-gray-700"
                    style={{ height }}
                />
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-[#FAFAFA]">
            {/* Header */}
            <View className="h-14 bg-[#0f766e] flex-row items-center px-4">
                <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-bold ml-2">Edit Hike</Text>
            </View>

            <ScrollView className="p-4 mb-2">
                {renderInputWithLabel(
                    'Name of Hike',
                    <MaterialIcons name="drive-file-rename-outline" size={22} color="#0f766e" />,
                    'Input name of hike',
                    form.name,
                    (t) => setForm({ ...form, name: t })
                )}

                {renderInputWithLabel(
                    'Location',
                    <Ionicons name="location-outline" size={22} color="#0f766e" />,
                    'Input location of hike',
                    form.location,
                    (t) => setForm({ ...form, location: t })
                )}

                {/* Date */}
                <View className="mb-4">
                    <View className="flex-row items-center mb-1">
                        <MaterialIcons name="date-range" size={22} color="#0f766e" />
                        <Text className="ml-2 font-semibold text-gray-700">Date</Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => setShowDatePicker(true)}
                        className="flex-row items-center bg-white rounded-lg border border-gray-300 px-3 py-3"
                    >
                        <Text className={form.date ? "text-black" : "text-gray-400"}>
                            {form.date || 'Select Date'}
                        </Text>
                    </TouchableOpacity>
                    {showDatePicker && (
                        <DateTimePicker
                            value={form.date ? new Date(form.date) : new Date()}
                            mode="date"
                            display="calendar"
                            onChange={handleDateChange}
                        />
                    )}
                </View>

                {/* Parking */}
                <View className="mb-4">
                    <View className="flex-row items-center mb-1">
                        <FontAwesome5 name="parking" size={18} color="#0f766e" />
                        <Text className="ml-2 font-semibold text-gray-700">Parking</Text>
                    </View>
                    <View className="bg-white rounded-lg border border-gray-300">
                        <Picker
                            selectedValue={form.parking}
                            onValueChange={(value) => setForm({ ...form, parking: value })}
                        >
                            <Picker.Item label="Yes" value="Yes" />
                            <Picker.Item label="No" value="No" />
                        </Picker>
                    </View>
                </View>

                {renderInputWithLabel(
                    'Length (km)',
                    <MaterialIcons name="straighten" size={22} color="#0f766e" />,
                    'Input length (only number)',
                    String(form.length),
                    (t) => setForm({ ...form, length: t.replace(/[^0-9.]/g, '') }),
                    'decimal-pad'
                )}

                {/* Difficulty */}
                <View className="mb-4">
                    <View className="flex-row items-center mb-1">
                        <FontAwesome5 name="mountain" size={18} color="#0f766e" />
                        <Text className="ml-2 font-semibold text-gray-700">Difficulty</Text>
                    </View>
                    <View className="bg-white rounded-lg border border-gray-300">
                        <Picker
                            selectedValue={form.difficulty}
                            onValueChange={(value) => setForm({ ...form, difficulty: value })}
                        >
                            <Picker.Item label="Easy 🟢" value="Easy" />
                            <Picker.Item label="Medium 🟡" value="Medium" />
                            <Picker.Item label="Hard 🔴" value="Hard" />
                        </Picker>
                    </View>
                </View>

                {renderInputWithLabel(
                    'Description',
                    <MaterialIcons name="description" size={22} color="#0f766e" />,
                    'Input description of hike',
                    form.description,
                    (t) => setForm({ ...form, description: t }),
                    'default',
                    true,
                    120
                )}

                <TouchableOpacity
                    onPress={handleSave}
                    className="bg-[#0f766e] rounded-lg p-4 items-center mt-2 flex-row justify-center"
                >
                    <MaterialIcons name="save" size={20} color="white" />
                    <Text className="text-white font-bold text-base ml-2">Save Changes</Text>
                </TouchableOpacity>
            </ScrollView>

            <Menu navigation={navigation} />
        </SafeAreaView>
    );
}