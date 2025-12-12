import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'; // <-- Import TouchableOpacity
import { NavigationProp, useNavigation } from '@react-navigation/native'; // <-- Import Navigation

import { CastMember } from '../models/MovieModel';
import React from 'react';
import { RootStackParamList } from '../navigation/types'; // <-- Import the types

interface CastItemProps {
  member: CastMember;
}

const PROFILE_IMAGE_URL = 'https://image.tmdb.org/t/p/w185'; // Smaller size for profiles

const CastItem: React.FC<CastItemProps> = ({ member }) => {
  const navigation =
    useNavigation<NavigationProp<RootStackParamList, 'Details'>>(); // Define navigation type
  const profileUrl = member.profile_path
    ? `${PROFILE_IMAGE_URL}${member.profile_path}`
    : 'https://via.placeholder.com/185x278.png?text=No+Photo'; // Placeholder for missing image

  const handlePress = () => {
    navigation.navigate('PersonDetail', {
      personId: member.id,
      personName: member.name,
    });
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.card}>
      <Image style={styles.profileImage} source={{ uri: profileUrl }} />
      <Text style={styles.actorName} numberOfLines={1}>
        {member.name}
      </Text>
      <Text style={styles.characterName} numberOfLines={1}>
        as {member.character}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 100, // Fixed width for horizontal scroll
    marginRight: 15,
    alignItems: 'center',
  },
  profileImage: {
    width: 100,
    height: 150,
    borderRadius: 8,
    marginBottom: 5,
    backgroundColor: '#eee',
    resizeMode: 'cover',
  },
  actorName: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
  },
  characterName: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
  },
});

export default CastItem;
