import 'react-native-gesture-handler'; // MUST be the first line

import * as React from 'react';

import MovieDetailScreen from './src/screens/MovieDetailScreen';
import MovieListScreen from './src/screens/MovieListScreen';
import { NavigationContainer } from '@react-navigation/native';
import PersonDetailScreen from './src/screens/PersonDetailScreen';
import { RootStackParamList } from './src/navigation/types';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';

enableScreens();

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="List"
        screenOptions={{
          headerStyle: { backgroundColor: '#1a1a1a' },
          headerTintColor: '#E9A60C',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        {/* List Screen */}
        <Stack.Screen
          name="List"
          component={MovieListScreen}
          options={{ title: 'Popular Movies', headerLeft: () => null }}
        />

        {/* Movie Details Screen */}
        <Stack.Screen
          name="Details"
          component={MovieDetailScreen}
          options={({ route }) => ({ title: route.params.movieTitle })}
        />

        {/* Person Details Screen (NEW) */}
        <Stack.Screen
          name="PersonDetail"
          component={PersonDetailScreen}
          options={({ route }) => ({ title: route.params.personName })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
