// App.tsx (Modified to use InitialLoadingScreen)

import 'react-native-gesture-handler';

import * as React from 'react';

// Screens and Types
import InitialLoadingScreen from './src/screens/InitialLoadingScreen'; // <-- New Splash Screen
import MovieDetailScreen from './src/screens/MovieDetailScreen';
import MovieListScreen from './src/screens/MovieListScreen';
import { NavigationContainer } from '@react-navigation/native';
import PersonDetailScreen from './src/screens/PersonDetailScreen';
import { RootStackParamList } from './src/navigation/types';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';

enableScreens();
const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          // Set the new splash screen as the starting point
          initialRouteName="InitialLoading"
          screenOptions={{
            headerStyle: { backgroundColor: '#1a1a1a' },
            headerTintColor: '#E9A60C',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        >
          {/* 1. Initial Loading Screen (No header needed) */}
          <Stack.Screen
            name="InitialLoading"
            component={InitialLoadingScreen}
            options={{ headerShown: false }}
          />

          {/* 2. List Screen */}
          <Stack.Screen
            name="List"
            component={MovieListScreen}
            options={{ headerShown: false }}
          />

          {/* 3. Movie Details Screen */}
          <Stack.Screen
            name="Details"
            component={MovieDetailScreen}
            options={({ route }) => ({ title: route.params.movieTitle })}
          />

          {/* 4. Person Details Screen */}
          <Stack.Screen
            name="PersonDetail"
            component={PersonDetailScreen}
            options={({ route }) => ({ title: route.params.personName })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
