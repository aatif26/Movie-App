import { ActivityIndicator, StatusBar, StyleSheet, Text, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';

import { RootStackParamList } from '../navigation/types';

const HEADER_COLOR = '#E9A60C'; // IMDB Gold
const BACKGROUND_COLOR = '#000000'; // Black

const InitialLoadingScreen: React.FC = () => {
  // Define navigation type to allow navigating to 'List'
  const navigation = useNavigation<NavigationProp<RootStackParamList, 'InitialLoading'>>();

  useEffect(() => {
    // Simulate any necessary initialization or check. 
    // Here, we use a simple timer before navigating to the main content.
    const timer = setTimeout(() => {
      navigation.replace('List'); 
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={BACKGROUND_COLOR} />
      
      {/* If you had a gold logo, you would put it here */}
      <Text style={styles.logoText}>Movie App</Text> 
      
      <ActivityIndicator size="large" color={HEADER_COLOR} style={styles.spinner} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: BACKGROUND_COLOR, // Stylish Black Background
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: HEADER_COLOR, // Stylish Gold Text
    marginBottom: 20,
  },
  spinner: {
    marginTop: 50,
  }
});

export default InitialLoadingScreen;