import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';

import { MovieService } from '../services/MovieService';
import { PersonDetail } from '../models/MovieModel';
import { RootStackParamList } from '../navigation/types';

type PersonDetailScreenRouteProp = RouteProp<RootStackParamList, 'PersonDetail'>;

const PROFILE_IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

const PersonDetailScreen: React.FC = () => {
  const route = useRoute<PersonDetailScreenRouteProp>();
  const { personId } = route.params;

  const [person, setPerson] = useState<PersonDetail | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPersonDetails = async () => {
      try {
        const details = await MovieService.getPersonDetails(personId);
        if (details) {
          setPerson(details);
        } else {
          setError('Could not load actor details.');
        }
      } catch (e) {
        setError('Error fetching data from API.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchPersonDetails();
  }, [personId]);

  if (isLoading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#E9A60C" />
      </View>
    );
  }

  if (error || !person) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>{error || 'Actor not found.'}</Text>
      </View>
    );
  }

  const profileUrl = person.profile_path 
    ? `${PROFILE_IMAGE_URL}${person.profile_path}` 
    : 'https://via.placeholder.com/500x750.png?text=No+Photo';

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image 
          style={styles.profileImage} 
          source={{ uri: profileUrl }} 
        />
        <View style={styles.headerInfo}>
            <Text style={styles.name}>{person.name}</Text>
            {person.place_of_birth && <Text style={styles.detailText}>Born in: {person.place_of_birth}</Text>}
            {person.birthday && <Text style={styles.detailText}>Birthday: {person.birthday}</Text>}
            {person.deathday && <Text style={styles.detailText}>Deceased: {person.deathday}</Text>}
        </View>
      </View>

      <View style={styles.biographyContainer}>
        <Text style={styles.heading}>Biography</Text>
        <Text style={styles.biographyText}>
          {person.biography || `${person.name} has no official biography available.`}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  profileImage: {
    width: 150,
    height: 225,
    borderRadius: 8,
    marginRight: 15,
    backgroundColor: '#ddd',
  },
  headerInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  detailText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  biographyContainer: {
    padding: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#E9A60C',
  },
  biographyText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444',
    textAlign: 'justify',
  },
  errorText: { fontSize: 18, color: 'red' },
});

export default PersonDetailScreen;