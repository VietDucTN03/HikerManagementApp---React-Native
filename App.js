import "./global.css";
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, Text, View } from 'react-native';
import { ThemeProvider } from "./src/services/ThemeContext";

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';

import AddHikeScreen from './src/screens/HikeScreens/AddHikeScreen';
import HikeDetailScreen from './src/screens/HikeScreens/HikeDetailScreen';
import EditHikeScreen from './src/screens/HikeScreens/EditHikeScreen';

import ObservationScreen from './src/screens/ObservationScreens/ObservationScreen';
import AddObservationScreen from './src/screens/ObservationScreens/AddObservationScreen';
import EditObservationScreen from './src/screens/ObservationScreens/EditObservationScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ThemeProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar style="auto" />

        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="HikeDetail" component={HikeDetailScreen} />
            <Stack.Screen name="AddHike" component={AddHikeScreen} />
            <Stack.Screen name="EditHike" component={EditHikeScreen} />

            <Stack.Screen name="Observation" component={ObservationScreen} />
            <Stack.Screen name="AddObservation" component={AddObservationScreen} />
            <Stack.Screen name="EditObservation" component={EditObservationScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </ThemeProvider>
  );
}
