// src/components/CastItem.tsx

import { IMAGE_BASE_URL, MovieService } from '../services/MovieService'; // Import IMAGE_BASE_URL
import { Image, StyleSheet, Text, View } from 'react-native';

import { CastMember } from '../models/MovieModel';
import React from 'react';

interface CastItemProps {
  member: CastMember;
}

const PROFILE_IMAGE_URL = 'https://image.tmdb.org/t/p/w185'; // Smaller size for profiles

const CastItem: React.FC<CastItemProps> = ({ member }) => {
  const profileUrl = member.profile_path 
    ? `${PROFILE_IMAGE_URL}${member.profile_path}` 
    : 'https://via.placeholder.com/185x278.png?text=No+Photo'; // Placeholder for missing image

  return (
    <View style={styles.card}>
      <Image
        style={styles.profileImage}
        source={{ uri: profileUrl }}
      />
      <Text style={styles.actorName} numberOfLines={1}>
        {member.name}
      </Text>
      <Text style={styles.characterName} numberOfLines={1}>
        as {member.character}
      </Text>
    </View>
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