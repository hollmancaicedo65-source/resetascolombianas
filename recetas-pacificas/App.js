import React from 'react';
import { StatusBar } from 'react-native';
import {
  useFonts,
  Lato_400Regular,
  Lato_400Regular_Italic,
  Lato_700Bold,
  Lato_700Bold_Italic,
} from '@expo-google-fonts/lato';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigation/AppNavigator';

// This is required for NativeWind to work
import { styled } from 'nativewind';

export default function App() {
  const [fontsLoaded] = useFonts({
    Lato_400Regular,
    Lato_400Regular_Italic,
    Lato_700Bold,
    Lato_700Bold_Italic,
  });

  if (!fontsLoaded) {
    return null; // Keep splash screen on while loading fonts
  }

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#3f51b5" />
      <AppNavigator />
    </NavigationContainer>
  );
}