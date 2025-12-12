import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';

import { Movie } from '../models/MovieModel';
import { MovieService } from '../services/MovieService';
import React from 'react';
import { RootStackParamList } from '../navigation/types';

interface MovieListItemProps {
  movie: Movie;
}

const MovieListItem: React.FC<MovieListItemProps> = ({ movie }) => {
  const navigation = useNavigation<NavigationProp<RootStackParamList, 'List'>>();
  const posterUrl = MovieService.getPosterUrl(movie.poster_path);

  // Function to handle the press and navigate
  const handlePress = () => {
    navigation.navigate('Details', {
      movieId: movie.id, // Pass the ID for data fetching
      movieTitle: movie.title, // Pass the title for the header
    });
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.container}>
      {/*  */}
      <Image style={styles.poster} source={{ uri: posterUrl }} />
      <View style={styles.info}>
        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.release}>Release Date: {movie.release_date}</Text>
        <Text style={styles.rating}>
          ⭐ Rating: {movie.vote_average.toFixed(1)} / 10
        </Text>
        <Text style={styles.overview} numberOfLines={3}>
          {movie.overview}
        </Text>
      </View>
   </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 10,
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: 6,
    marginRight: 10,
    backgroundColor: '#eee', // Placeholder background
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  release: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  rating: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E9A60C', // IMDB-like yellow
    marginBottom: 5,
  },
  overview: {
    fontSize: 12,
    color: '#333',
  },
});

export default MovieListItem;
