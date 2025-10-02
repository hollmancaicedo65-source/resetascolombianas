import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Platform } from 'react-native';

import RecipeListScreen from '../screens/RecipeListScreen';
import RecipeDetailScreen from '../screens/RecipeDetailScreen';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const MainStackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="RecipeList"
      screenOptions={{
        headerStyle: {
          backgroundColor: Platform.OS === 'android' ? '#3f51b5' : '',
        },
        headerTintColor: Platform.OS === 'android' ? 'white' : '#3f51b5',
        headerTitleStyle: {
          fontFamily: 'Lato_700Bold',
        },
      }}
    >
      <Stack.Screen
        name="RecipeList"
        component={RecipeListScreen}
        options={{ title: 'Recetas del Pacífico' }}
      />
      <Stack.Screen
        name="RecipeDetail"
        component={RecipeDetailScreen}
        // We can make the title dynamic based on the recipe name
        options={({ route }) => ({
          title: 'Detalle',
        })}
      />
    </Stack.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false, // The Stack Navigator handles its own header
        drawerLabelStyle: { fontFamily: 'Lato_400Regular', fontSize: 16 },
        drawerActiveTintColor: '#3f51b5',
      }}
    >
      <Drawer.Screen
        name="Home"
        component={MainStackNavigator}
        options={{
          title: 'Inicio',
        }}
      />
      {/* You can add other screens to the drawer here, like "About" or "Favorites" */}
    </Drawer.Navigator>
  );
};

export default AppNavigator;